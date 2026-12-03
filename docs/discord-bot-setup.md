# Set up the check-in bot in 772 Hackers & Hustlers

This walkthrough creates a Discord app, invites the bot into **[772 Hackers & Hustlers](https://discord.gg/4NjRQEdFX)**, and registers the `/checkin` slash command. Tokens stay in a local `.env` file and are never committed.

You need Node 20+, pnpm, and a Discord account that can add bots to that server (owner or a role with **Manage Server**).

## Copy-paste values for the Discord forms

Use these values in the [Developer Portal](https://discord.com/developers/applications) as you follow the steps below.

### New Application popup

- **Name:** `Reset Crew Bot`
- Then agree to the Developer Terms of Service and click **Create**.

### General Information

- **Description** (copy as-is):

```
Daily habit check-ins for the 772 Hackers & Hustlers Reset Crew. Use /checkin to log sunlight, protein breakfast, walk, lift, or lights-out and keep your streak going.
```

- **Tags:** `productivity`, `fitness`, `utility`
- **App Icon:** optional. If you add one, use a square PNG of at least 512×512 pixels.
- **Interactions Endpoint URL:** leave blank. This bot uses the gateway, not an HTTP interactions endpoint.
- **Terms of Service URL** and **Privacy Policy URL:** leave blank, or use `https://github.com/elo-perkele/reset-crew` if a URL is required.

Copy the **Application ID** from this page into `.env` as `DISCORD_CLIENT_ID`.

### Bot page

- **Username:** `Reset Crew Bot`
- **Public Bot:** OFF
- **Requires OAuth2 Code Grant:** OFF
- **Privileged Gateway Intents** (Presence, Server Members, and Message Content): all three OFF
- Click **Reset Token**, copy the token, and paste it only into `apps/bot/.env` as `DISCORD_TOKEN`. Never commit it, and never paste it into chat or a screenshot.

### Installation page

- **Install Link:** None. Invite the bot with the OAuth2 URL in step 5 instead of a default install link.

### `apps/bot/.env`

After `cp apps/bot/.env.example apps/bot/.env`, fill in:

```
DISCORD_TOKEN=paste-bot-token-here
DISCORD_CLIENT_ID=paste-application-id-here
DISCORD_GUILD_ID=paste-772-server-id-here
N8N_WEBHOOK_URL=https://example.com/placeholder
```

`N8N_WEBHOOK_URL` can stay as that placeholder until the n8n workflow is ready. Replace the other three lines with the values you copy from the portal and from the 772 Hackers & Hustlers server ID (step 4).

## 1. Create the application

1. Open the [Discord Developer Portal](https://discord.com/developers/applications) and click **New Application**.
2. Name it `Reset Crew Bot`, agree to the Developer Terms, and create it.

## 2. Add a bot and copy the token

1. Open the **Bot** tab and click **Reset Token** (or **Reset Token** after the bot user is created) to reveal a token.
2. Copy the token into a password manager or a scratch note. This value goes only in `apps/bot/.env`. Never paste it into the repo, a chat, or a screenshot.
3. Under **Privileged Gateway Intents**, you can leave Message Content, Server Members, and Presence off. The bot only needs the default Guilds intent.

## 3. Copy the Application ID

On the **General Information** tab, copy the **Application ID**. This is `DISCORD_CLIENT_ID`.

## 4. Copy the 772 Hackers & Hustlers server ID

1. In the Discord desktop or web app, open **User Settings → Advanced** and turn on **Developer Mode**.
2. Right-click the **772 Hackers & Hustlers** server icon (or its name) and choose **Copy Server ID**. This is `DISCORD_GUILD_ID`.

## 5. Invite the bot to the server

Build this URL, replacing `CLIENT_ID` with your Application ID:

```
https://discord.com/oauth2/authorize?client_id=CLIENT_ID&permissions=2147502080&scope=bot%20applications.commands
```

The scopes are `bot` and `applications.commands`. The permission integer `2147502080` is **Send Messages**, **Embed Links**, and **Use Slash Commands** only.

Open the URL while logged into Discord, pick **772 Hackers & Hustlers**, authorize, and confirm the bot appears in the member list.

## 6. Fill in `apps/bot/.env`

From the repo root:

```bash
cp apps/bot/.env.example apps/bot/.env
```

Edit `apps/bot/.env` (it is gitignored):

```
DISCORD_TOKEN=your-discord-bot-token
DISCORD_CLIENT_ID=your-discord-application-id
DISCORD_GUILD_ID=your-discord-server-id
N8N_WEBHOOK_URL=https://your-n8n.example/webhook/reset-crew-checkin
```

`N8N_WEBHOOK_URL` must be a valid `https://` URL because the bot validates it at startup. If the n8n workflow is not ready yet, use a temporary request bin or any placeholder URL you control. Check-ins will fail until a real webhook is in place; command registration still works.

## 7. Register `/checkin` and run the bot

From the repo root, after `pnpm install`:

```bash
pnpm deploy:bot-commands
pnpm dev:bot
```

`pnpm deploy:bot-commands` runs `tsx src/deploy-commands.ts` in `apps/bot` and registers `/checkin` on the guild. The bot also re-registers the command when it starts, so you can skip the deploy script and only run `pnpm dev:bot` if you prefer.

In Discord, type `/checkin`. You should see habit choices: `sunlight`, `protein-breakfast`, `walk`, `lift`, and `lights-out`, plus an optional note.

If `/checkin` does not appear, wait a minute, then try restarting the Discord client. Confirm the Application ID and guild ID in `.env` match the app you invited, and that you authorized the `applications.commands` scope.

## Codespaces troubleshooting

If `pnpm` fails with `ERR_UNKNOWN_BUILTIN_MODULE`, a globally installed pnpm is too new for the container's Node. Run `npx -y pnpm@9 install` (that resolves to the pinned 9.15.9 line), or rebuild the container so Corepack can activate the version in `package.json`.

## Useful commands

| Command | What it does |
| --- | --- |
| `pnpm deploy:bot-commands` | Register `/checkin` without starting the bot |
| `pnpm dev:bot` | Start the bot with file watching (`tsx watch src/index.ts`) |
| `pnpm --filter @reset-crew/bot start` | Start the bot once, without watching |
| `pnpm --filter @reset-crew/bot test` | Run the bot unit tests |
| `pnpm --filter @reset-crew/bot typecheck` | Type-check `apps/bot` |

Do not commit `.env`, tokens, or client secrets.
