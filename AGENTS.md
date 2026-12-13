# Working on Notibra

Read `Notibra_Master_Prompt_FINAL.txt` at the root. It is the authoritative contract. In later sessions start with §0A, the relevant sections, docs/HANDOVER.md and docs/TASKS.md. Keep full scope in docs/ROADMAP.md. Work one agreed milestone at a time.

For M03 follow §0A's full reading list and batch workflow. Aim for 2–3 related batches per task when feasible, with focused tests after each and one reviewed PR per group. Follow the agreed scope even when the group is smaller. Preserve the complete continuation in `docs/HANDOVER.md` and return it in the handoff with updated checkpoint details, gaps and a verified private preview when available.

- Use the existing Codex Cloud checkout. Verify public `ibrahem0alhaj/Notibra`, origin, remote HEAD and main, local branch, HEAD, edits, required merges and successful PR and main CI before branching. Keep previews private. Preserve local work. Use a milestone branch. No direct main pushes, force pushes, merges, visibility changes or deployment. Respect the user's model selection and billing boundaries.
- Only fictional examples. No identifiers, patient material, credentials, encounter logging, analytics, remote processing, runtime AI, database or paid dependency. Keep facts in memory. Serve fonts, content and icons locally.
- Version bilingual content in src/content. Preserve the difference between false, zero, absent, unavailable and inactive answers. Derive suggestions, warnings and presentation from the same active facts. Keep evidence links and test both inclusion and exclusion. Never generate unsupported clinical assertions, treatments or reassurance.
- Check original sources and record actual sections/dates and gaps. Draft status persists until documented independent review. No patient-use claims.
- Node 24 LTS, npm lockfile. Use focused Vitest tests while editing. At checkpoints use `npm run check` and `npm run test:e2e` against the built app. Inspect relevant English/Arabic mobile and desktop flows. Update docs and review the staged diff, then verify milestone push, PR and CI separately.
