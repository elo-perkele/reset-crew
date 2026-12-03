# Reset Crew (inner circle of Discord Server "772 Hackers & Hustlers")

Starter monorepo for a small Discord-based team (founding team members) which can self organize on Discord and this GitHub repo.

TBD list the required description for how to implement the discord, GitHub project repo(s), and (TBD to name and initialize and invite members to the) GH Organization.

List of Living Documents planned:

 **Energy, Strength & Reset** habit guide. Time management playbook. Allows members to build accountability into the day to day behaviors. 

Notice your current daily activity hours as functional or dysfunctional/blocking/insufficient. Realistic estimation of your actual capacity will take practicing. On the other hand it is now a good time to open ones mind to the potential capacity limit (what is your ceiling for how much you can change your life, how much control can you exert in a year? Utilizing our tools, knowledge, and approach it may only take a few weeks to adjust into the new mental paradigm which is a variant of 'abundance mindset'. Limitless creativity and initiative will create a feedback loop, the generator powering our individual and collective upward spirals. No more complacency and wasted time and resources. We don't let each other or ourselves sell short. APATHY, there's no way around it or to avoid it. We all get that way at the end of the night. The only way is to chip away at the repeating self sabotage, the barnacles on the vessel of your selfhood and environment. No longer will we let ourselves or our environment be counter-productive, or under appreciated. We will take all your problems and break them apart into smaller ones until they are able to be rationally addressed in a framework of GSD getting things done. It's been done before, if not by your younger self, then by us. We will lead each other by example into the future. Or you can do the minimum and communicate only in ephemeral ways and leech off the systems others have built. Doesn't it feel a sickness to be a lurker, a bystander in life and society? The truth is we must all be consultants for each other, life coaches for ourselves and the love of the craft, and knowledge-work-literate* understanding how to process the information, signals and messages we are in an improvisational dance with as we scroll down link paths, and begin to reawaken our listening and observational faculties. If everything you say and hear, each message captured by your attention, and your by reflex record the relevant insights and update your modeled knowledge in a 2nd brain or simply a text file or note taking app as new info reaches your eyes and ears, you likely will be horrified to realize how buried your head is currently in the sand. Sure you may only forget the occasional appointment, but the real tragic thing is the psychic and energetic conditioning which has left many of us without ambition. Just surviving, not thriving... I will maintain. I will not accumulate barnacles the rest of my existence when we have the solutions and just need a extra push to upskill our interfacing with each other and with the latest approaches to streamlining life in the age of knowledge and information. Knowledge is power when applied and acted on decisively and consistently. Waiting is becoming an archaic and self-destructive behavior to allow yourself to be victimized by anymore. Asynchronous communication and task planning allows us to spin dozens of plates or projects and master many expertises. There are between 30 and 40 thousand skills which LinkedIn uses to matchmake and streamline the roles we inevitably must be selected for. What skills can your unique place in this 2026 time offer? How to bundle them into a stack of compatible skills which may chain together to exponentially increase what you can accomplish? Work is the process of moving things in space. Knowledge work is moving information into an effortless format which requires only a formulation of a sentence a message we can then emit with speech or a voicemail or sms or email... We can share to the public forums like Facebook and have a digital surface others can pay attention to whenever. Amazon understands this. they were the first to require all project divisions in their organization to maintain a minimal self-service portal offering the menu of the services they provide forthrightly. This defined the roles of the members making up that team or pod. They delegated among themselves who would be the primary owner of each menu item offered to other teams company wide as well as customers in many cases. Bookstore inventory management systems matured into digital content libraries (ebook, audiobook, media). Articles (also known as documents) are the leafs of a branching structure which may have one branch of Nonfiction Articles (book) with many leafs (each nonfiction book by unique isbn identity)... Another branch for Fiction books, one for ebooks, audiobooks, etc.. the Video Series in the branch of Streaming Content on PRIME Video are each Article objects/items and the Streaming Content branch is a collection of objects/itemList with unique identity number and the label 'Streaming Content'. So categories and category items are the parent child structural primitives which enable grouping and recategorizing individual content instances, the leafs, as needed. The leaf can belong to just one branch, not multiple. The granular nonfiction/fiction branches allow the organization to delegate and split areas of concern among various employee pods so changes to Fictions underlying nuanced genres and such can be performed (moving the genre label information in the schema is work, even if it's just cut and paste some text on a database form somewhere, the digital bits in memory are being rewritten and thus movement has occurred at the electrical level. Next they have to broadcast a menu update to all pods subscribing to (who rely on some defined process to be informed a new Fiction genre has been invented by our innovative linguistic nature as a society of language dependent symbolic representation tweakers. There is a Single Source of Truth in the schema definition syntax which is basically just labels and identity values which are assigned a primary category. So GenreMystery is an instance member of the FictionGenres category which defines the genres a fiction document may be assigned or reassigned from when selecting its genre. in a sort of hierarchical matteat once in practice)  and information and it's So if you needed  twe ought to give the tools and people around us who can of what you said and hereby promised to yourself. 

ownvalues/own.purposes (the WHY, enumerate your own priorities and needs/wants/vision?),

 own.projects (the HOW, via many granular projects & project actions), from your device userAgent (who will you be here?), 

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
