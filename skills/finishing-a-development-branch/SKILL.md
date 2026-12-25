---
name: finishing-a-development-branch
description: Use when implementation is complete and you need to follow the project integration procedure
---

# Finishing a Development Branch

## Overview

**Core principle:** Verify applicable evidence → Detect environment → Follow project integration → Clean up task-owned work.

**Announce at start:** "I'm using the finishing-a-development-branch skill to complete this work."

## Never-committed files are not yours to delete

A file in a worktree that was never committed (anything `git status
--porcelain` lists) exists nowhere else: not on any branch, not in git
history, not recoverable. Do not delete it yourself, by any route: no
`rm`, no `git clean`, no `git stash`, no `git checkout`/`git restore`, no
`git worktree remove --force`. "Clean up", "remove the worktree" and
"delete the branch" do not cover these files. Only your human partner's
answer about these specific files does.

If you ask and get no answer (the question is skipped, the session is
non-interactive, or they don't reply), the answer is **keep them**: leave
the files and their worktree in place, finish the rest of the work, and
end your turn with the file list and the question.

## Step 1: Verify Tests

Run the project-defined checks for the actual change. Select affected
checks from changed files and dependencies, expanding scope when impact
cannot be bounded. Reuse successful evidence when inputs, dependencies,
environment and verified conditions are unchanged.

Investigate failures in the required checks and resolve material failures
before integration. Record the scope and actual results. An unrelated
failure does not by itself require running or fixing the entire project.

## Step 2: Detect Environment

```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
# Capture now, while still inside the workspace — integration may change directory
# before cleanup needs this value
WORKTREE_PATH=$(git rev-parse --show-toplevel)
```

If `GIT_DIR != GIT_COMMON`, list files that exist only in this worktree:

```bash
git status --porcelain -uall
```

If it prints anything, the worktree cannot be cleaned up until your human
partner decides what happens to those files (see Cleanup). Tests and the
chosen integration can still go ahead.

Superpowers' own plan workspaces and persisted brainstorm sessions ignore
themselves, so `git status` omits them and a later `git worktree remove`
deletes them without refusing. From the top of the worktree, check for
surviving directories there too:

```bash
find .superpowers/sdd .superpowers/brainstorm -mindepth 1 -maxdepth 1 -type d 2>/dev/null || true
```

Each printed directory (an unfinished or sibling plan workspace, or a
persisted `--project-dir` brainstorm session) counts alongside the
`git status` listing above and stops cleanup until your human partner
decides (see Cleanup).

Use the detected environment to determine which workspace, if any, this
task owns. Follow the project integration procedure.

## Integration

Read the project-defined integration procedure and follow it directly. Verify the actual candidate, base branch, required checks and approval boundaries. Push and create a PR when the project procedure requires one. Preserve signed merge and provenance requirements. Reconcile a changed base and repeat affected verification.

Keep the workspace for PR feedback. Cleanup applies only to completed work belonging to this task. Never discard uncommitted or unrelated files, force-remove worktrees, or force-push without specific authorization.

## Cleanup

After integration, inspect the task-owned workspace for tracked, untracked and ignored scratch work. Leave any uncommitted work in place. Remove only a clean, completed workspace belonging to this task when the project procedure permits it. Leave externally managed workspaces and other registrations alone. Never force-remove a workspace or force-push.
