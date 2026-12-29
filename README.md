# Ajaia Docs

A focused collaborative document workspace built for the Ajaia Full Stack Product Engineer assessment.

## Features
- Create, rename, edit and reopen documents.
- Rich text: bold, italic, underline, H1/H2, bullet and numbered lists.
- Import `.txt` and `.md` files (maximum 2 MB).
- Demo user switching with seeded users.
- Owner can share a document with another seeded user as editor or viewer.
- Owned and shared documents appear in separate sidebar sections.
- SQLite persistence and server-side access checks.
- Autosave after edits.

## Requirements
- Node.js 20 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173.

The API runs at http://localhost:4000. SQLite data is created in `data/ajaia.sqlite` on first run.

## Demo accounts
| Name | Email | Role |
|---|---|---|
| Sahar Fatima | sahar@example.com | Seeded owner |
| Ali Khan | ali@example.com | Demo collaborator |
| Noor Ahmed | noor@example.com | Demo collaborator |

Use the user selector in the top-right to switch accounts. Create a document as Sahar, share it with `ali@example.com`, then switch to Ali and open **Shared with me**. Try sharing as viewer and editor.

## Import support
Only `.txt` and `.md` are supported. `.docx` is intentionally not included to keep import behavior reliable within the timebox. Maximum file size is 2 MB.

## Tests
```bash
npm test
```

## Production build
```bash
npm run build
npm start
```
The Express server serves the Vite build in production. Set `PORT` if the platform assigns a port. Set `DATA_DIR` to a persistent mounted directory for SQLite.

## Deployment notes
Deploy as one Node web service with a persistent disk/volume mounted at `DATA_DIR` (for example, a platform that supports persistent volumes). Build command: `npm install && npm run build`. Start command: `npm start`. Do not use ephemeral filesystem storage for a reviewer-facing deployment because SQLite data would be lost on restart. Configure HTTPS at the hosting platform.

## Security and scope
This is an assessment demo, not production authentication. The user selector is a mock identity mechanism and the `x-user-id` header is not secure authentication. Server-side ownership and share checks are implemented to demonstrate access logic. Do not use real confidential documents or deploy as a production service without replacing mock auth with verified sessions, adding CSRF/rate limiting, and hardening upload handling.