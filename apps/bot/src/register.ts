import { REST, Routes } from "discord.js";
import { checkinCommand } from "./command";
import type { BotEnv } from "./env";

export async function registerGuildCommands(
  env: Pick<BotEnv, "DISCORD_TOKEN" | "DISCORD_CLIENT_ID" | "DISCORD_GUILD_ID">,
): Promise<void> {
  const rest = new REST({ version: "10" }).setToken(env.DISCORD_TOKEN);
  await rest.put(
    Routes.applicationGuildCommands(env.DISCORD_CLIENT_ID, env.DISCORD_GUILD_ID),
    { body: [checkinCommand.toJSON()] },
  );
}
