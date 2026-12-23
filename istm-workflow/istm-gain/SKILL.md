---
name: istm-gain
description: "Report the measured effect of using istm on this project's code size, cost and speed, from real benchmark results only. Use when the user says istm gain, asks what istm saves, or wants proof that the skills help."
---

# istm Gain

Report only what has been measured. One shot: change no files and no modes.

1. Look for `docs/benchmarks/results.md` in the project.
2. If it exists, show its figures with the date, the tasks, the models and the number of runs, so the reader can judge them.
3. If it does not exist, say that nothing has been measured yet. Do not estimate, recall or invent percentages. Offer to run a comparison: the same three or more tasks with and without the skill, recording lines changed, tokens and time, then saving the raw results to that file.

For a real count of the shortcuts recorded in this codebase, point to `/istm-debt`.
