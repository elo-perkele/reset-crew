import { CheckinSchema, type Checkin } from "@reset-crew/shared";
import { z } from "zod";
import { mockCheckins } from "./mock-checkins";

const PayloadSchema = z.union([
  z.array(CheckinSchema),
  z.object({ checkins: z.array(CheckinSchema) }),
]);

export async function loadCheckins(
  trackerUrl: string | undefined = import.meta.env.VITE_TRACKER_URL,
): Promise<{ checkins: Checkin[]; source: "mock" | "tracker" }> {
  const url = trackerUrl?.trim();
  if (!url) {
    return { checkins: mockCheckins, source: "mock" };
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Tracker request failed (${response.status})`);
  }

  const parsed = PayloadSchema.parse(await response.json());
  const checkins = Array.isArray(parsed) ? parsed : parsed.checkins;
  return { checkins, source: "tracker" };
}
