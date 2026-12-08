# Contoso Orders: how we work

- Node.js and Express, CommonJS modules.
- Business rules live in `src/services/` as pure functions. Routes in `src/routes/` stay thin.
- Money is always an integer number of **paise**. Never use floating point for stored or returned amounts; round once at the end.
- Every change to `src/services/` needs unit tests in `test/` using `node:test` and `node:assert`.
- Run `npm test` before you finish and make sure it passes.
- Keep pull requests small: one issue per pull request, with a short summary of what changed and how it was tested.
