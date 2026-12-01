import type { Unit } from "../types/Weather";
import { color } from "./colors";

const dayLabel = new Intl.DateTimeFormat("es", {
  weekday: "short", day: "numeric", month: "short", timeZone: "UTC",
});
export const formatDay = (date: string) => dayLabel.format(new Date(`${date}T00:00:00Z`));
export const temperature = (value: number | null | undefined, unit: Unit) =>
  Number.isFinite(value) ? color(`${value} °${unit}`, "yellow") : "—";
export const message = (e: unknown) => e instanceof Error ? e.message : String(e);
