import { config } from "dotenv";
import { Client, Events, GatewayIntentBits } from "discord.js";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { handleCheckin } from "./checkin";
import { loadEnv } from "./env";
import { registerGuildCommands } from "./register";

const here = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.resolve(here, "../.env") });

const env = loadEnv();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, async (readyClient) => {
  await registerGuildCommands(env);
  console.log(`Logged in as ${readyClient.user.tag}. /checkin registered.`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "checkin") return;
  await handleCheckin(interaction, { webhookUrl: env.N8N_WEBHOOK_URL });
});

await client.login(env.DISCORD_TOKEN);
