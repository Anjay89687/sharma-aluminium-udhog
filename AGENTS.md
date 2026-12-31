<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Local Live Server Rules

- The project uses **`npm run dev`** on **`http://localhost:3000`** with automatic hot reload (Fast Refresh).
- **Do NOT** stop, restart, switch ports, or swap to `npm run start` when editing code — saved changes auto-update on the same server.
- Run `npm run typecheck` and `npm run lint` to verify edits without killing port `3000`.
- Local MongoDB runs via the automatic Windows service `MongoDB` (`mongodb://127.0.0.1:27017/sharma_aluminium`), and storage uses UploadThing (`UPLOADTHING_TOKEN` in `.env.local`).
- Keep `src/components/dev/LocalChangeSelector.tsx` strictly localhost-only.
