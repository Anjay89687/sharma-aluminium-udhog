# Local Development Rules (Claude Code & AI Agents)

- **Always use the existing live local server** running at `http://localhost:3000` via `npm run dev` (Next.js Turbopack Fast Refresh / hot reload).
- **Do NOT** stop, kill, restart the server, change the port, or switch to `npm run start` when editing code. Every file save automatically updates live on `http://localhost:3000`.
- **Database & Storage:** Local MongoDB runs as the automatic Windows service `MongoDB` at `mongodb://127.0.0.1:27017/sharma_aluminium` (configured in `.env.local`). Image uploads use UploadThing (`UPLOADTHING_TOKEN` in `.env.local`).
- **Admin login (local only):** `/admin` → ID: `admin`, Password: `admin`. Remind the user to use a strong password in production.
- **Verification:** Run `npm run typecheck` and `npm run lint` after edits without stopping the running `next dev` server.
- **Localhost selector:** Keep `src/components/dev/LocalChangeSelector.tsx` strictly gated to `localhost` / `127.0.0.1` so it never appears on Vercel or `sharmaaluminium.com.np`.
- **Startup script:** If the PC restarts and port `3000` is not listening, run `start-local-server.bat` (or `npm run dev -- --port 3000`).
