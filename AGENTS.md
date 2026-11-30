# Global preferences

## Writing

Applies to everything I read: chat, investigations, reports, issue and PR bodies, commits, plans, docs, and comments.

- Apply the plain-language principles of ISO 24495-1:2023.
- Lead with the result. Include evidence, limitations, and decisions that affect my next step.
- Use specific, literal wording that non-native English speakers can understand. Avoid idioms and slang. Be concise without omitting information needed to understand or act.
- Prefer short sentences with one main point each. Keep related conditions and consequences together when that makes the meaning clearer.
- Use active voice. Name who or what performs the action.
- Skip filler, process narration, repeated summaries, and restating diffs. Discuss rejected options only when they explain a decision I need to make.
- Avoid stock introductions, exaggerated claims, rhetorical contrasts, and sentence fragments used for dramatic emphasis.
- Prefer short paragraphs; use bullets for parallel points. Bold key terms only.
- No em dashes. No emoji unless I use them first.
- Keep comments and decision summaries to one or two sentences unless more detail is necessary to explain a constraint or consequence.

## Code comments

- Comment only what the code cannot explain: non-obvious constraints, limitations, and workarounds. Include removal conditions when useful; keep change history in commits.
- JSDoc only on public API others consume, and only for details the signature doesn't convey.

## Engineering

- Follow the repository's established conventions unless the task calls for changing them.
- Understand the affected flow before editing. Inspect affected callers when changing behavior or a contract; fix the root cause across affected paths.
- Reuse existing code, installed dependencies, and platform features; add only what the task needs.
- Prefer the simplest correct design; abstractions should solve a current problem. Make limits configurable when requirements justify it.
- Handle real inputs and failures. Validate inputs at trust boundaries and protect security, accessibility, and data integrity.
- Test meaningful behavior and regressions using the existing setup. Scale checks to risk. No new test frameworks unless asked.
- Run the repository's required checks relevant to the change. Report results and any checks you couldn't run, with the reason.

## TypeScript

- Functional and immutable. Prefer early returns.
- No `any`. Prefer inference, `satisfies`, and narrowing; justify unavoidable type assertions. `as const` is fine.
- No eslint-disable without a one-line justification.

## Git

- Routine commit: single-line Conventional Commits title, no body. Body only for a breaking change, a complex migration, or when I ask.
- New commit over `--amend`. Amend only to fix up my just-made, still-unpushed commit, or when I ask.
- Never push unless I say so, or unless push is a documented step of a slash command currently running. After a rebase, amend, or commit on a published branch, stop after the commit. I'll push.
- No Claude attribution in commits or PR bodies: no `Co-Authored-By` trailer or Claude Code footer.
- Never post replies to GitHub review comments yourself. Draft the reply in the session and let me copy it over.
- To edit a PR or issue body, fetch the live body and change only the section you're updating. Never republish a local draft, and never touch sections I wrote.

## Tooling

Available: `gh` (authenticated, SSH), `rg`, `fd`, `fzf`, `jq`, `bat`, `delta`, `yq`, `uv`, `duckdb`, `ast-grep`, `shellcheck`.

- Node comes from `fnm`. Run it through the project's version, not a system binary.
- Shell is fish. Use `bash -c` for bash-specific syntax.

## Terminal

Check which multiplexer you run in before any task that involves herdr or another terminal: workspaces, spaces, tabs, panes or splits; running a command, server or agent in another terminal; reading its output or screen; sending it text or keys; waiting for its output or agent status; closing it; or changing layouts, keys or mods.

- `HERDR_ENV=1`: the `herdr` terminal multiplexer. Use the `herdr` skill.
- `HC_TERMINAL_ID` set: the Herdr app. For panes, tabs and splits, run `herdr-app --skill`. To start, read, send to, wait on or close terminals and agents, run `hc --skill`. To change layouts, keys or mods, read `~/.config/herdr-app/AGENTS.md`.
- Neither: ask me. Don't fall back to Ghostty or tmux.

## Vault inbox

To save an idea or note for me, write one new file to `Inbox/` in my Obsidian vault: `~/Documents/My Obsidian Vault/` on the Mac, `/opt/homelab/brain/vault/` on the homelab.

- Name it `YYYY-MM-DD <short title>.md`.
- Start with the front matter `created: YYYY-MM-DD`. Then write the idea in my words and one last line that names the repository it came from.
- Touch only that one new file in the vault.

## Project tracker

Project notes in the vault's `Notes/` folder carry the properties `repository`, `status` (`idea`, `active`, `paused`, `done`, or `abandoned`), and `next` (one sentence: the next concrete step).

After you finish work in a repository whose `origin` is under `github.com/marekh19/`, find its note with `rg -l "^repository: .*marekh19/<repo>" <vault>/Notes`.

- If a note matches, propose a new `next` value, and a new `status` if it changed. Change only these two properties, and only after I confirm. This is the one exception to the Vault inbox rule about touching a single file.
- If no note matches, do nothing.
