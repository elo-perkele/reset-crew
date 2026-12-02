import { describe, expect, it } from "vitest";
import { buildCheckin } from "./checkin";
import { loadEnv } from "./env";

describe("buildCheckin", () => {
  it("builds a payload that matches the shared schema", () => {
    expect(
      buildCheckin({
        user: "maya",
        habit: "protein-breakfast",
        date: "2026-12-02",
        note: "eggs",
      }),
    ).toEqual({
      user: "maya",
      habit: "protein-breakfast",
      date: "2026-12-02",
      note: "eggs",
    });
  });

  it("drops blank notes", () => {
    const payload = buildCheckin({
      user: "maya",
      habit: "sunlight",
      date: "2026-12-02",
      note: "   ",
    });
    expect(payload.note).toBeUndefined();
  });

  it("rejects an unknown habit", () => {
    expect(() =>
      buildCheckin({
        user: "maya",
        habit: "doomscroll",
        date: "2026-12-02",
      }),
    ).toThrow();
  });
});

describe("loadEnv", () => {
  const valid = {
    DISCORD_TOKEN: "token",
    DISCORD_CLIENT_ID: "client",
    DISCORD_GUILD_ID: "guild",
    N8N_WEBHOOK_URL: "https://n8n.example/webhook/checkin",
  };

  it("returns parsed env when all fields are present", () => {
    expect(loadEnv(valid).N8N_WEBHOOK_URL).toBe(valid.N8N_WEBHOOK_URL);
  });

  it("throws a helpful error when a field is missing", () => {
    expect(() => loadEnv({ ...valid, DISCORD_TOKEN: "" })).toThrow(
      /DISCORD_TOKEN/,
    );
  });
});
