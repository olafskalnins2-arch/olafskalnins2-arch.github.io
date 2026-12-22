#!/bin/bash
# Renders one share of the film on one machine and pushes the frames as it goes.
# bash watch/film/worker.sh <share 0..n-1> <n> <first frame>   -> branch claude/render-<share>
# With CUT=<file in this folder>, only the frames of that shorter cut; NAME sets the branch name. W, SPP, NOISE and NOBLUR go on to trace.py
set -eo pipefail
k=$1 n=$2 first=$3 film=$(cd "$(dirname "$0")" && pwd) T=${FARM:-/tmp/farm}; repo=$(git -C "$film" rev-parse --show-toplevel); mkdir -p "$T"; cd "$T"
[ -x v/bin/python ] || { uv venv -q -p 3.13 v; uv pip install -q -p v/bin/python bpy==5.3.1 numpy scipy; }
[ -f ex/meta.json ] || node "$film/export.cjs" "$T/ex"
h=$(cd ex && ls | LC_ALL=C sort | xargs sha256sum | sha256sum | cut -c1-64); echo "scene $h"
[ -n "$NOCHECK" ] || [ "$h" = "$(cat "$film/scene.sha256")" ] || { echo "SCENE DIFFERS: stop"; exit 3; }
x=ex; [ -z "$BRIDGE" ] || { x=exb; v/bin/python "$film/bridge.py" ex exb $BRIDGE; }   # new frames between two shots, see bridge.py
b=claude/${NAME:-render}-$k; [ -z "$CUT" ] || export FR=$(python3 -c "import json; F = [f for a, b in json.load(open('$film/$CUT')) for f in range(a, b+1)]; print(*F[$k::$n])")
[ -d wt ] || { git -C "$repo" worktree add -q --detach "$T/wt"; git -C wt checkout -q --orphan "frames-$k-$$"; git -C wt rm -rfq . ; }
save() { cp -n out/f????.exr wt/ 2>/dev/null || true; cd wt; git add -A; git diff --cached --quiet || git commit -qm "Render share $k"; for i in 1 2 3 4; do git push -q origin HEAD:refs/heads/$b && break; sleep $((i*4)); done; ls | wc -l; cd ..; }
mkdir -p out; (v/bin/python "$film/trace.py" $x out $((first+k)) ${LAST:-1199} $n > trace.log 2>&1; echo $? > code) & p=$!
while kill -0 $p 2>/dev/null; do sleep 5; c=$(ls out | grep -c '^f....\.exr$' || true); [ $((c - ${s:-0})) -ge 12 ] && { save; s=$c; }; done
save; echo "exit $(cat code), $(ls out | grep -c '^f....\.exr$') frames"; exit $(cat code)
