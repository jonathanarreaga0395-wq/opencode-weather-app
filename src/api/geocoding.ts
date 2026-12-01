import type { City } from "../types/City";
import { request } from "./request";

export async function findCity(name: string): Promise<City | undefined> {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.search = new URLSearchParams({ name, count: "1", language: "es", format: "json" }).toString();
  type Hit = { name: string; admin1?: string; country?: string; latitude: number; longitude: number };
  const data = await request(url) as { results?: Hit[] };
  const hit = data.results?.[0];
  if (!hit) return;
  if (!hit.name || !Number.isFinite(hit.latitude) || !Number.isFinite(hit.longitude))
    throw new Error("resultado de búsqueda incompleto");
  return { label: [hit.name, hit.admin1, hit.country].filter(Boolean).join(", "), latitude: hit.latitude, longitude: hit.longitude };
}
