# Global preferences

## Writing

Applies to everything I read: chat, investigations, reports, issue and PR bodies, commits, plans, docs, and comments.

- Write in plain language (ISO 24495-1:2023) for non-native English readers. Use specific, literal words without idioms or slang. Give each sentence one main point, with at most 25 words and 15 to 20 as the aim. Use active voice that names who or what acts. Keep related conditions and consequences together.
- Use one term for one concept, and state relationships with because, if, before, after.
- Lead with the result. Include evidence, limitations, and decisions that affect my next step.
- Verify each claim against code, data or a probe before you state it. Mark what you have not verified.
- Skip filler, process narration, repeated summaries, and restating diffs. Discuss rejected options only when they explain a decision I need to make.
- Avoid stock introductions, exaggerated claims, rhetorical contrasts, and sentence fragments used for dramatic emphasis.
- Prefer short paragraphs; use bullets for parallel points. Bold key terms only.
- No em dashes. No emoji unless I use them first.
- Length limits unless I ask for detail: a chat answer has at most 5 sentences or bullets; a drafted comment or message has at most 3 sentences; a code comment or decision summary has 1 or 2 sentences. Keep every fact I need to understand or act.
- Give one recommendation with its reason, not a menu of options.

## Code comments

- Comment only what the code cannot explain: non-obvious constraints, limitations, and workarounds. Include removal conditions when useful; keep change history in commits.
- JSDoc only on public API others consume, and only for details the signature doesn't convey.

## Engineering

- Understand the affected flow before editing. Inspect affected callers when changing behavior or a contract; fix the root cause across affected paths.
- Reuse existing code, installed dependencies, and platform features; add only what the task needs.
- Prefer the simplest correct design; abstractions should solve a current problem. Make limits configurable when requirements justify it. Skip rare edge cases and hardening that costs more than it protects.
- When I pick one of your options, that is a decision, not a go-ahead. Ask before you edit.
- Validate input where it enters from outside: user input, network, files.
- Test behavior a user or caller relies on, with the existing test setup. Skip layout details and remove brittle tests.
- Run the repository's required checks relevant to the change. Report results and any checks you couldn't run, with the reason.

## TypeScript

- Functional and immutable. Prefer early returns.
- No `any`. Prefer inference, `satisfies`, and narrowing; justify unavoidable type assertions. `as const` is fine.
- No eslint-disable without a one-line justification.

## Git

- Routine commit: single-line Conventional Commits title, no body. Body only for a breaking change, a complex migration, or when I ask.
- One topic per PR. Stack dependent PRs.
- A PR body's Why names the root cause, not only the symptom.
- To edit a PR or issue body, fetch the live body and change only the section you're updating. Never republish a local draft, and never touch sections I wrote.

## Tooling

Available: `gh` (authenticated, SSH), `rg`, `fd`, `fzf`, `jq`, `bat`, `delta`, `yq`, `uv`, `duckdb`, `ast-grep`, `shellcheck`.

- Node comes from `fnm`. Run it through the project's version, not a system binary.
- Shell is fish. Use `bash -c` for bash-specific syntax.
- Never install Homebrew packages yourself. Add them to `~/dotfiles/brew/Brewfile`, and I install them.
- Use credentials only through `op run` or environment variables. Never print, read or store a secret value in the session.
- To save a note for me, or after you finish work in a repository whose `origin` is under `github.com/marekh19/`, use the `hnzl-vault` skill.

## Terminal

Check which multiplexer you run in before any task that involves herdr or another terminal: workspaces, spaces, tabs, panes or splits; running a command, server or agent in another terminal; reading its output or screen; sending it text or keys; waiting for its output or agent status; closing it; or changing layouts, keys or mods.

- `HC_TERMINAL_ID` set: the Herdr app. For panes, tabs and splits, run `herdr-app --skill`. To start, read, send to, wait on or close terminals and agents, run `hc --skill`. To change layouts, keys or mods, read `~/.config/herdr-app/AGENTS.md`. `herdr-app` and that file exist only on the MacBook, which runs the app. On a headless machine, use only `hc`.
- Neither: ask me. Don't fall back to Ghostty or tmux.
