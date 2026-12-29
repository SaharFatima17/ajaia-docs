# Submission contents

- `src/`: React application and reusable UI components.
- `server/`: Express API, SQLite database, routes, middleware and repository access logic.
- `tests/`: automated document access test.
- `README.md`: setup, demo accounts, supported import types, tests and deployment instructions.
- `ARCHITECTURE.md`: architecture, data model, trade-offs and next steps.
- `AI_WORKFLOW.md`: AI usage and verification checklist.
- `package.json`, `vite.config.js`, `index.html`: project configuration.

## Links to complete before submission
- Live product URL: [ADD DEPLOYED URL]
- Walkthrough video URL: [ADD VIDEO URL]
- Google Drive folder URL: [ADD DRIVE FOLDER URL]

## Reviewer demo
1. Sign in as Sahar Fatima in the user selector.
2. Create a document and enter formatted content.
3. Share it with `ali@example.com` as Editor.
4. Switch the user selector to Ali Khan and open the document under Shared with me.
5. Switch back to Sahar and share with `noor@example.com` as Viewer; switch to Noor and verify view-only behavior.

## Known limitations
- Mock identity selector, not production authentication.
- TXT and Markdown import only; maximum 2 MB.
- No live multi-user editing, comments, version history or DOCX support.
- A persistent volume is required in production deployment for SQLite durability.