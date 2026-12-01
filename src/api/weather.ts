import type { City } from "../types/City";
import type { Unit, Daily } from "../types/Weather";
import { request } from "./request";

function forecastUrl(city: City, unit: Unit, fields: Record<string, string>) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: String(city.latitude), longitude: String(city.longitude),
    temperature_unit: unit === "C" ? "celsius" : "fahrenheit", ...fields,
  }).toString();
  return url;
}

export async function current(city: City, unit: Unit) {
  const data = await request(forecastUrl(city, unit, { current: "temperature_2m" })) as { current?: { temperature_2m?: number } };
  const temp = data.current?.temperature_2m;
  if (temp == null || !Number.isFinite(temp)) throw new Error("temperatura no disponible");
  return temp;
}

export async function week(city: City, unit: Unit) {
  const { daily } = await request(forecastUrl(city, unit, {
    daily: "weather_code,temperature_2m_min,temperature_2m_max,precipitation_probability_max", forecast_days: "7", timezone: "auto",
  })) as { daily?: Daily };
  if (daily?.time?.length !== 7) throw new Error("pronóstico semanal incompleto");
  return daily;
}
