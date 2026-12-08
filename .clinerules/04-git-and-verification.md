# 04 — Git Discipline & Verification

**Scope:** How the agent begins a task, how it writes files, and what it must prove before finishing.
**Status:** Non-negotiable. Violating the git prohibition is a hard stop.

---

## 1. Strict Git Prohibition

The agent **MUST NOT** execute any of the following:

- `git commit`
- `git push`
- `git merge`
- `git rebase`
- `git reset --hard`, `git checkout --force`, or any history-rewriting command
- Switching to, creating on, or modifying **`main`** (no `git checkout main`, no `git switch main`, no commits/merges into `main`)

**Allowed (read-only only):**

- `git status` / `git status --short`
- `git diff` / `git diff --stat` / `git diff --cached`
- `git log` / `git show` / `git branch --show-current`

Commits are proposed to the user as text and executed **manually by the user**. The agent never stages or commits on the user's behalf.

## 2. DeepSeek V4 Flash Execution Protocol

### 2.1 Start-of-Task Read Protocol

Before planning, editing, or answering anything non-trivial, **read**:

1. `memory-bank/activeContext.md`
2. `.clinerules/01-architecture-astro.md`
3. `.clinerules/02-design-tokens-wcag.md`
4. `.clinerules/03-i18n-copy-legal.md`
5. `.clinerules/04-git-and-verification.md`

Never act on assumptions about the current phase, branch, or constraints — the memory bank is authoritative.

### 2.2 Zero-Truncation Rule

- Every file is written **completely**. Never emit `// ... existing code`, `<!-- ... -->`, `/* unchanged */`, or any abbreviation placeholder.
- Never leave `TODO`, `FIXME`, `TBD`, or stub implementations in a finished file.
- If a file is too large for one edit, split it into multiple sequential chunks that together produce the complete file.

### 2.3 Atomic Whitelist Scope

- Create or modify **only** the files explicitly authorized in the active task prompt. Do not opportunistically refactor, reformat, or "improve" unrelated files.
- Target **3–5 files per execution** in UI-building blocks to keep diffs reviewable.
- Do not touch `src/`, `astro.config.mjs`, `tsconfig.json`, `package.json`, lockfiles, or deployment config unless the task names them explicitly.
- If a required change falls outside the whitelist, stop and report it instead of making the change.

## 3. Mandatory End-of-Task Verification Gate

Before reporting a task as complete, the agent must:

1. **Run the full gate and reach exit code `0` for every step:**
   ```bash
   npm run check && npm run build && npm run lint && npm run format:check
   ```
   - `npm run check` → `astro check` (types + Astro diagnostics)
   - `npm run build` → `astro build` (static output to `./dist/`)
   - `npm run lint` → `eslint .` (flat config)
   - `npm run format:check` → `prettier --check .`
2. **Update persistent memory:**
   - `memory-bank/activeContext.md` — current phase/block, branch, what changed, next step.
   - `memory-bank/progress.md` — mark completed items, keep phase checklist accurate.
3. **Propose a Conventional Commit message** for manual user review (never commit it). Use `type(scope): summary` with an imperative, lowercase summary, for example:
   ```
   chore(governance): add agentic rules and project memory bank
   ```
4. **Report verification results** — each gate's outcome, the changed-file list (`git status --short`), and any deviations.

## 4. Compliance Checklist

- [ ] No `git commit`/`push`/`merge`/`rebase`; `main` untouched.
- [ ] Only read-only git commands were used.
- [ ] `memory-bank/activeContext.md` and `.clinerules/01`–`04` were read before starting.
- [ ] Every written file is complete; no truncation markers or TODOs.
- [ ] Only whitelisted files were created or modified.
- [ ] `npm run check && npm run build && npm run lint && npm run format:check` all exited `0`.
- [ ] `activeContext.md` and `progress.md` were updated.
- [ ] A Conventional Commit message was proposed for manual review (not executed).
