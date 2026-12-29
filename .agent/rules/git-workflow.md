# Git Workflow

- Check the branch and working tree before Git changes. Keep existing user work and stage only the intended files.
- Follow the repository's branch and PR conventions. Task branches such as `feature/packing-scan` or `docs/frontend-guides` are useful when work needs isolation. There is no required `develop` branch.
- Commit and push when requested or authorized. Prefer concise Conventional Commit messages and include relevant verification results in PR descriptions.
- End every commit message after its last content line. Never add a `Co-Authored-By: Codex` trailer or any AI co-author trailer, including during an amend or squash.
- Keep dependencies, generated builds, logs, and local secrets out of commits. Include the npm lockfile when dependency declarations change. Preserve shared history and get explicit permission for destructive Git operations.
