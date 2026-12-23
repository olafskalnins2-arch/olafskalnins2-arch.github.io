#!/bin/bash
# A machine that has finished its own share takes over the end of a slower one, and pushes to its own branch.
# bash watch/film/help.sh <own share> <share to help> <skip its first N frames from 28>
set -eo pipefail
k=$1 s=$2 from=$3 film=$(cd "$(dirname "$0")" && pwd); cd "${FARM:-/tmp/farm}"; L=$(python3 -c "print(*[f for f in range(28+$s,1200,11) if f>=$from][::-1])"); echo "$(echo $L | wc -w) frames"
(FR="$L" v/bin/python "$film/trace.py" ex out 0 0 > help.log 2>&1; echo $? > code) & p=$!
save() { cp -n out/f????.exr wt/ 2>/dev/null || true; (cd wt; git add -A; git diff --cached --quiet || git commit -qm "Render share $k, helping $s"; git push -q origin "HEAD:refs/heads/claude/render-$k" || true); }
while kill -0 $p 2>/dev/null; do sleep 25; save; done; save; echo "exit $(cat code), $(ls out | grep -c exr) frames"; exit $(cat code)
