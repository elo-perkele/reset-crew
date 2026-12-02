import { config } from "dotenv";
import {
  Client,
  Events,
  GatewayIntentBits,
  REST,
  Routes,
} from "discord.js";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { handleCheckin } from "./checkin";
import { checkinCommand } from "./command";
import { loadEnv } from "./env";

const here = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.resolve(here, "../.env") });

const env = loadEnv();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, async (readyClient) => {
  const rest = new REST({ version: "10" }).setToken(env.DISCORD_TOKEN);
  await rest.put(
    Routes.applicationGuildCommands(env.DISCORD_CLIENT_ID, env.DISCORD_GUILD_ID),
    { body: [checkinCommand.toJSON()] },
  );
  console.log(`Logged in as ${readyClient.user.tag}. /checkin registered.`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "checkin") return;
  await handleCheckin(interaction, { webhookUrl: env.N8N_WEBHOOK_URL });
});

await client.login(env.DISCORD_TOKEN);
