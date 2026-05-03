# AGENTS.md

Guidance for AI coding agents working in this repository.

## Goal
Build and maintain this project with small, safe, production-quality changes. Favor clear code, mobile-friendly UI, and predictable behavior.

## Working style
- Inspect the repository before editing.
- Identify the root cause before changing code.
- Make the smallest safe change that solves the task.
- Do not rewrite large files unless necessary.
- Preserve existing functionality unless explicitly asked to remove it.
- Keep the app usable on mobile screens.
- Prefer simple, readable implementations.
- Do not add new dependencies unless clearly necessary.

## Commands
Use the commands that exist in the repository. Check for these first:

```bash
npm install
npm run dev
npm run build
npm run lint
npm test
```

If a command does not exist, do not invent it. Explain that it was unavailable.

## Validation
After code changes, make a best effort to run available checks:

1. Install dependencies if needed.
2. Run the build command if available.
3. Run linting if available.
4. Run tests if available.
5. Inspect affected files for regressions.

Report exactly what was run and whether it passed or failed.

## Git workflow
- Do not push directly to the default branch unless the user explicitly asks for a direct push.
- Prefer a short-lived branch and pull request for non-trivial changes.
- Use clear commit messages.
- Keep unrelated files out of the change.
- Before finishing, summarize changed files and remaining risks.

## Debugging rules
When fixing a bug, report:

1. Root cause
2. Minimal fix
3. Files changed
4. Validation performed
5. Remaining risks or follow-up work

## UI rules
- Keep layouts responsive.
- Avoid tiny tap targets on mobile.
- Prefer accessible labels and semantic HTML.
- Do not break keyboard navigation.
- Keep visual changes consistent with the existing design.

## Definition of done
A task is done when:

- The requested behavior is implemented.
- The app builds or the unavailable build command is clearly reported.
- The changes are minimal and focused.
- The final response explains what changed and how it was validated.
