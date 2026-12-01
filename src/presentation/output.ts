import type { Daily, Unit } from "../types/Weather";
import { color } from "../utils/colors";
import { conditions } from "../utils/constants";
import { formatDay, temperature } from "../utils/format";

export const reportError = (text: string) => console.error(color(text, "red", process.stderr));
export function showWeek(label: string, daily: Daily, unit: Unit) {
  const rows = daily.time.map((date, i) => {
    const code = daily.weather_code?.[i];
    const sky = (code != null && conditions[code]) || "Sin descripción";
    const rain = daily.precipitation_probability_max?.[i];
    return `${formatDay(date)} | ${sky} | Mín ${temperature(daily.temperature_2m_min?.[i], unit)} | Máx ${temperature(daily.temperature_2m_max?.[i], unit)} | Precip. ${Number.isFinite(rain) ? `${rain} %` : "—"}`;
  });
  console.log(`Pronóstico de 7 días: ${label}\n${rows.join("\n")}`);
}
