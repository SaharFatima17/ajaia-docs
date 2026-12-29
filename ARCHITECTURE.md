# Architecture and trade-offs

## Product slice
Ajaia Docs focuses on a reliable single-document editing loop: create or import → edit → autosave → reopen → share → verify access as another demo user.

## Structure
- `src/App.jsx`: page orchestration, selected user/document, autosave and API interactions.
- `src/components/Sidebar.jsx`: owned/shared navigation and import/create actions.
- `src/components/Toolbar.jsx`: TipTap formatting commands.
- `src/components/ShareDialog.jsx`: share form, permission selection and collaborator list.
- `src/lib/api.js`: fetch wrapper and consistent error handling.
- `server/routes/`: HTTP endpoints for users, documents and uploads.
- `server/repositories/documentRepository.js`: access and edit policy queries.
- `server/db.js`: SQLite schema and seeded demo identities.
- `tests/`: automated access-control behavior test.

## Data model
`users` stores seeded demo identities. `documents` stores HTML content, title, owner and update time. `shares` joins a document to a user with `editor` or `viewer` permission. A document is visible to its owner or a user with a share row. Only the owner or an editor can update content; only the owner can manage sharing.

## Deliberate trade-offs
- SQLite keeps setup friction low and persists locally; deployment must mount a persistent volume.
- TipTap provides structured browser editing without recreating a full office suite.
- TXT/Markdown import is supported; DOCX parsing is deferred.
- Mock user switching makes sharing demonstrable without spending the timebox on auth infrastructure.
- Autosave is debounced to reduce write frequency. Real-time multi-cursor collaboration and conflict resolution are out of scope.

## Next 2–4 hours
1. Replace mock identity with secure authentication and session cookies.
2. Add document version history and restore.
3. Add DOCX import/export and stronger content sanitization.
4. Add integration tests for API authorization and upload validation.
5. Add optimistic concurrency/version checks for simultaneous edits.