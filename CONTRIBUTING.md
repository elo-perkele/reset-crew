# Contributing

Thanks for helping with Reset Crew. The habit guide itself is opt-in; contributions here are about the shared tools, not about policing anyone's routine.

## Join the crew on Discord

Chat and coordination happen in **772 Hackers & Hustlers**: [join the server](https://discord.gg/4NjRQEdFX).

## Workflow

1. Create a branch from `main`, named like `feat/...`, `fix/...`, or `docs/...`.
2. Keep the change focused. Update tests when you change shared streak logic or schemas.
3. Run `pnpm test` and `pnpm typecheck` locally. Build the dashboard with `pnpm build` if you touched `apps/dashboard`.
4. Push the branch and open a pull request. Fill in the PR template so reviewers know what to try.
5. Wait for GitHub Actions to pass. Ask for a review from someone on the crew before merging.

Do not commit secrets, `.env` files, or personal health data. Use the placeholders in `.env.example` and the n8n workflow.

## Repo layout

- `packages/shared` — schemas and streak math used by the bot, dashboard, and web component
- `apps/bot` — Discord slash command
- `apps/dashboard` — Vite + React UI
- `packages/web-components` — Lit `<streak-badge>`
- `n8n/` — importable workflow skeleton
- `docs/` — SysML model and [Discord bot setup](docs/discord-bot-setup.md)

## Local commands

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm dev:dashboard
pnpm deploy:bot-commands
pnpm dev:bot
```

Use pnpm, not npm, so the workspace links stay consistent.
