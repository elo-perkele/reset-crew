import { SlashCommandBuilder } from "discord.js";

export const checkinCommand = new SlashCommandBuilder()
  .setName("checkin")
  .setDescription("Log a daily reset habit")
  .addStringOption((option) =>
    option
      .setName("habit")
      .setDescription("Which habit did you complete?")
      .setRequired(true)
      .addChoices(
        { name: "Morning sunlight", value: "sunlight" },
        { name: "Protein breakfast", value: "protein-breakfast" },
        { name: "Walk", value: "walk" },
        { name: "Lift", value: "lift" },
        { name: "Lights out", value: "lights-out" },
      ),
  )
  .addStringOption((option) =>
    option
      .setName("note")
      .setDescription("Optional note")
      .setRequired(false)
      .setMaxLength(500),
  );
