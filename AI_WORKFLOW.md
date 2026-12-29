# AI workflow note

## Tools
- ChatGPT was used as an engineering assistant for requirement decomposition, initial architecture, implementation scaffolding, and documentation drafting.

## Where AI accelerated work
- Converted the broad brief into a deliberately small vertical slice.
- Suggested a modular client/server folder layout and a practical SQLite data model.
- Helped draft API boundaries, UI component responsibilities, setup instructions, and trade-off notes.

## Human review and changes
- The implementation was kept intentionally narrow: TXT/Markdown import, seeded demo users, owner/editor/viewer access, and no real-time collaboration.
- Mock authentication is explicitly labelled as a demo limitation rather than represented as secure production auth.
- Deployment notes call out the persistent-volume requirement for SQLite.

## Verification performed / to perform before submission
- Run `npm install`, `npm run dev`, and walk through create, edit, refresh, import and share flows.
- Run `npm test` to verify owner/shared/unrelated-user access behavior.
- Verify viewer cannot edit and an unrelated user cannot open a document.
- Build with `npm run build` and deploy to a persistent-volume host.
- Record the walkthrough only after testing the deployed URL.

> Update this note to reflect the exact tools and checks you personally used. Do not claim a check passed until you have run it.