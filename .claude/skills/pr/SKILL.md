---
name: pr
description: Build, commit, push, and open a PR with auto-merge. Use when the user asks to ship current changes, open a PR, or wraps up a feature ready for review.
---

# /pr

Goal: the current changes are on a pull request that merges itself once CI passes.

1. **Check once.** Skip anything that already passed on this same code.
   - `web/` code: `cd web && npm run lint && npm test && npm run build`. If pages, navigation, or crisis links changed, run `npm run test:e2e` in place of the build; it does its own. A wording-only edit (text inside existing strings) needs only `npm test`; CI runs the build.
   - `web/src/data/`: also `npx tsx scripts/validate-content.ts` from the repo root.
   - Fix failures your changes caused. If something else is failing, say so and don't work around it.
2. **Commit.** Group related changes into logical commits with conventional commit messages. Leave unrelated changes out and mention them.
3. **Push.** `git push -u origin HEAD`, never from `master`, which deploys to production. Branch first if needed.
4. **Open the PR.** `gh pr create` with a title and body you write: what changed, and how it was checked. Then `gh pr merge --auto --squash`. Where `gh pr` is refused, as in cloud sessions, use the `gh api` equivalents.
5. **Report** the PR URL and anything you skipped.
