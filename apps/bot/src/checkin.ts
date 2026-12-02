import type { ChatInputCommandInteraction } from "discord.js";
import { CheckinSchema, type Checkin } from "@reset-crew/shared";

export function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

export function buildCheckin(input: {
  user: string;
  habit: string;
  date: string;
  note?: string | null;
}): Checkin {
  const note = input.note?.trim() ? input.note.trim() : undefined;
  return CheckinSchema.parse({
    user: input.user,
    habit: input.habit,
    date: input.date,
    note,
  });
}

export async function postCheckin(
  webhookUrl: string,
  checkin: Checkin,
): Promise<void> {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(checkin),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Webhook failed (${response.status}): ${body}`);
  }
}

export async function handleCheckin(
  interaction: ChatInputCommandInteraction,
  opts: { webhookUrl: string; now?: string },
): Promise<void> {
  const habit = interaction.options.getString("habit", true);
  const note = interaction.options.getString("note");
  const user = interaction.user.username;

  try {
    const checkin = buildCheckin({
      user,
      habit,
      date: opts.now ?? todayUtc(),
      note,
    });
    await interaction.deferReply({ ephemeral: true });
    await postCheckin(opts.webhookUrl, checkin);
    await interaction.editReply(
      `Logged **${checkin.habit}** for ${checkin.date}. Nice work.`,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    if (interaction.deferred || interaction.replied) {
      await interaction.editReply(`Could not log that check-in: ${message}`);
    } else {
      await interaction.reply({
        content: `Could not log that check-in: ${message}`,
        ephemeral: true,
      });
    }
  }
}
