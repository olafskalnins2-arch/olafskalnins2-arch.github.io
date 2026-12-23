---
name: film-brain
description: Loads the brain with the user's rules, lessons, project state and agent briefs. Use at the start of every session if the text "BRAIN LOADED" is not already in the conversation, before any film, 3D, render, sound or marketing work, and whenever the user corrects something or says remember.
---

1. If "BRAIN LOADED" is not in the conversation, run `.claude/hooks/load-brain.sh` from the project folder and follow what it prints.
2. Open only the notes the index lists for the task, and use the agent briefs in `brain/agents/`.
3. After a correction, a new wish or an own mistake, follow `brain/how-the-brain-learns.md` and push in the same turn.
