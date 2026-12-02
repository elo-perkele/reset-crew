import { z } from "zod";

const EnvSchema = z.object({
  DISCORD_TOKEN: z.string().min(1),
  DISCORD_CLIENT_ID: z.string().min(1),
  DISCORD_GUILD_ID: z.string().min(1),
  N8N_WEBHOOK_URL: z.string().url(),
});

export type BotEnv = z.infer<typeof EnvSchema>;

export function loadEnv(
  source: Record<string, string | undefined> = process.env,
): BotEnv {
  const result = EnvSchema.safeParse({
    DISCORD_TOKEN: source.DISCORD_TOKEN,
    DISCORD_CLIENT_ID: source.DISCORD_CLIENT_ID,
    DISCORD_GUILD_ID: source.DISCORD_GUILD_ID,
    N8N_WEBHOOK_URL: source.N8N_WEBHOOK_URL,
  });

  if (!result.success) {
    const fields = result.error.issues
      .map((issue) => issue.path.join("."))
      .join(", ");
    throw new Error(
      `Missing or invalid env: ${fields}. Copy apps/bot/.env.example to apps/bot/.env`,
    );
  }

  return result.data;
}
