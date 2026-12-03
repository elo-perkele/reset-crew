# Reset Crew (inner circle of Discord Server "772 Hackers & Hustlers")

Starter monorepo for a small Discord-based team (founding team members) running a 7-week **Energy, Strength & Reset** habit guide.

A `/checkin` slash command on a [discord.js](https://discord.js.org) bot posts each log to an [n8n](https://n8n.io) workflow. n8n appends the row to a tracker (Google Sheets first; NocoDB or Grist later) and posts streak updates back to Discord. A React + TypeScript dashboard reads the tracker and shows streaks.

> **This habit plan is optional.** Nobody on the crew is required to follow it. Supplements mentioned in the guide are a personal choice and should be discussed with a doctor. A health plan shared by a founder or roommate should never feel like a condition of work or housing.

## Join the crew on Discord

The crew hangs out in **772 Hackers & Hustlers**: [join the server](https://discord.gg/4NjRQEdFX).

## Architecture

```mermaid
flowchart LR
  A[Discord server] -->|"/checkin command"| B[Discord bot - discord.js]
  B -->|webhook JSON| C[n8n workflow]
  C -->|append row| D[(Tracker - Sheets or NocoDB)]
  C -->|streak and wins posts| A
  D -->|REST API| E[React dashboard - TypeScript]
```

The SysML v2 textual model lives in [`docs/architecture.sysml`](docs/architecture.sysml).

| Package | Role |
| --- | --- |
| `packages/shared` | Zod `CheckinSchema` / `StreakSchema` and `computeStreaks()` |
| `apps/bot` | discord.js v14 bot: `/checkin` and webhook POST |
| `apps/dashboard` | Vite + React dashboard (TanStack Table + Recharts) |
| `packages/web-components` | Lit `<streak-badge>` for wikis and other pages |
| `n8n/checkin-workflow.json` | Importable n8n skeleton |

## Quick start

You need Node 20+ and [pnpm](https://pnpm.io) 9 (this repo pins `pnpm@9.15.9` in `packageManager`). This repo uses pnpm workspaces.

```bash
git clone https://github.com/elo-perkele/reset-crew.git
cd reset-crew
pnpm install
pnpm test
pnpm typecheck
```

### Dashboard (local)

```bash
pnpm dev:dashboard
```

Open [http://localhost:5173](http://localhost:5173). With no `VITE_TRACKER_URL`, the app uses built-in mock check-ins.

To point it at a live tracker, copy `apps/dashboard/.env.example` to `apps/dashboard/.env` and set `VITE_TRACKER_URL` to a URL that returns JSON: either an array of check-ins `{ user, habit, date, note? }` or `{ "checkins": [ ... ] }`.

### Bot

The full walkthrough is in [`docs/discord-bot-setup.md`](docs/discord-bot-setup.md). It covers creating the app, inviting the bot into **772 Hackers & Hustlers**, and filling `.env`.

1. Follow that guide (Developer Portal app, bot token, client ID, guild ID, OAuth invite).
2. Copy `apps/bot/.env.example` to `apps/bot/.env` and fill in `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`, `DISCORD_GUILD_ID`, and `N8N_WEBHOOK_URL`. Never commit `.env`.
3. Import `n8n/checkin-workflow.json` into n8n, replace the Google Sheets and Discord webhook placeholders, and paste the webhook URL into `.env`.
4. Register the slash command and start the bot:

```bash
pnpm deploy:bot-commands
pnpm dev:bot
```

The bot also registers `/checkin` on the guild at startup. Habits: `sunlight`, `protein-breakfast`, `walk`, `lift`, `lights-out`, plus an optional note.

## Open in GitHub Codespaces

1. On the repo page, click **Code → Codespaces → Create codespace on main**.
2. The [devcontainer](.devcontainer/devcontainer.json) uses Node 22. After create, Corepack activates the pinned pnpm and runs `pnpm install`.
3. Add Codespace secrets for the bot env vars if you want to run `pnpm dev:bot` in the cloud.
4. Run `pnpm dev:dashboard` and use the forwarded port 5173.

## Try the dashboard in CodeSandbox or StackBlitz

Because this repository is private, the person opening it needs access to the GitHub repo.

- **StackBlitz:** [https://stackblitz.com/github/elo-perkele/reset-crew](https://stackblitz.com/github/elo-perkele/reset-crew) — when prompted, open `apps/dashboard`.
- **CodeSandbox:** [https://codesandbox.io/p/github/elo-perkele/reset-crew](https://codesandbox.io/p/github/elo-perkele/reset-crew) — same path, start the dashboard dev script.

Locally, `pnpm dev:dashboard` is the same Vite app.

## Contributing

Work happens on branches and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md).

```bash
git checkout -b feat/short-name
# make changes
pnpm test && pnpm typecheck
git push -u origin HEAD
```

Then open a pull request against `main`. CI runs install, typecheck, tests, and the dashboard build on every push and PR.

## License

MIT. See [LICENSE](LICENSE).
