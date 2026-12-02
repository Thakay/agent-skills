# Changes

## 1.2.1

- This is the last release. The repository is archived and no longer updated.
- cold-read 1.0.1: the scripts run when the skill is reached through a symlinked folder, and `run.mjs` resolves relative `--prompts` and `--reports` paths, so Codex readers no longer fail to write their reports.

## 1.2.0

- cold-read 1.0.0: isolated persona reviews of a document on Claude Code and Codex, with isolation recipe 1, per-run checks for tool calls, turns, stray files, canary phrases and private terms, and an optional private profile with contract version 1.
- session-context-close 1.1.0: after a compaction, the sweep scans the transcript from before it for what the summary left out, and the transcript stays a source, never a home.

## 1.1.0

- Public under the MIT license.
- Collection layout for more skills: README index, a guide per skill in `docs/`, CONTRIBUTING, a pull request template, and CI on Linux and Windows.
- `npm run check` verifies every skill's frontmatter, guide, README row, and links, and scans an optional local denylist of personal terms.
- session-context-close 1.0.1: `license: MIT` in the frontmatter.

## 1.0.0

- Portable, explicitly invoked session-close workflow.
- Optional external Markdown profile with contract version 1.
- Read-only profile validation helper and dependency-free tests.
- Codex manual invocation metadata and customization guidance.
