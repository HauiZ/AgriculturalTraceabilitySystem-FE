---
trigger: model_decision
description: Use when creating branches or preparing commits and pull requests for VTA.
---

# Git Workflow

- Check the branch and working tree before Git changes. Keep existing user work and stage only the intended files.
- Use `develop` as the default branch for frontend development. For work that needs isolation, start a task branch from `develop` and target `develop` when opening a PR.
- Commit and push when requested or authorized. Prefer concise Conventional Commit messages and include relevant verification results in PR descriptions.
- End every commit message after its last content line. Never add a `Co-Authored-By: Codex` trailer or any AI co-author trailer, including during an amend or squash.
- Keep dependencies, generated builds, logs, and local secrets out of commits. Include the npm lockfile when dependency declarations change. Preserve shared history and get explicit permission for destructive Git operations.
