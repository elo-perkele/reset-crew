import { describe, expect, it } from "vitest";
import { StreakBadge } from "./streak-badge";

describe("streak-badge", () => {
  it("renders the user and a pluralized streak", async () => {
    const el = document.createElement("streak-badge") as StreakBadge;
    el.user = "Ada";
    el.days = 7;
    document.body.appendChild(el);
    await el.updateComplete;
    const text = el.shadowRoot?.textContent ?? "";
    expect(text).toContain("Ada");
    expect(text).toContain("7 day streak");
    el.remove();
  });

  it("uses singular copy for a one-day streak", async () => {
    const el = document.createElement("streak-badge") as StreakBadge;
    el.user = "Rio";
    el.days = 1;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot?.textContent).toContain("1 day streak");
    el.remove();
  });
});
