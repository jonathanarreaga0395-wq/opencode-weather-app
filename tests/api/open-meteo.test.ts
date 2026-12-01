import { afterEach, expect, mock, spyOn, test } from "bun:test";
import { findCity } from "../../src/api/geocoding";
import { current, week } from "../../src/api/weather";
import { daily, madrid } from "../helpers/fixtures";

afterEach(() => mock.restore());
const city = { ...madrid, label: "Madrid, España" };
function reply(data: unknown, status = 200) {
  return spyOn(globalThis, "fetch").mockResolvedValue(Response.json(data, { status }));
}

test("geocodifica el nombre completo y conserva las coordenadas del primer resultado", async () => {
  const fetch = reply({ results: [madrid] });
  expect(await findCity("Madrid, España")).toEqual({ label: city.label, latitude: madrid.latitude, longitude: madrid.longitude });
  const url = new URL(String(fetch.mock.calls[0]?.[0]));
  expect(Object.fromEntries(url.searchParams)).toEqual({ name: "Madrid, España", count: "1", language: "es", format: "json" });
});

test("distingue búsqueda vacía de resultado incompleto", async () => {
  const fetch = reply({});
  expect(await findCity("ninguna")).toBeUndefined();
  fetch.mockResolvedValue(Response.json({ results: [{ name: "Madrid" }] }));
  await expect(findCity("Madrid")).rejects.toThrow("resultado de búsqueda incompleto");
});

test("acepta cero grados y comunica temperaturas ausentes y errores HTTP", async () => {
  const fetch = reply({ current: { temperature_2m: 0 } });
  expect(await current(city, "C")).toBe(0);
  expect(new URL(String(fetch.mock.calls[0]?.[0])).searchParams.get("temperature_unit")).toBe("celsius");
  fetch.mockResolvedValue(Response.json({ current: {} }));
  await expect(current(city, "C")).rejects.toThrow("temperatura no disponible");
  fetch.mockResolvedValue(new Response(null, { status: 429 }));
  await expect(current(city, "C")).rejects.toThrow("HTTP 429");
});

test("solicita siete días en hora local y rechaza semanas incompletas", async () => {
  const fetch = reply({ daily });
  expect(await week(city, "F")).toEqual(daily);
  const params = new URL(String(fetch.mock.calls[0]?.[0])).searchParams;
  expect(Object.fromEntries(params)).toMatchObject({
    forecast_days: "7", timezone: "auto", temperature_unit: "fahrenheit",
    daily: "weather_code,temperature_2m_min,temperature_2m_max,precipitation_probability_max",
  });
  fetch.mockResolvedValue(Response.json({ daily: { time: daily.time.slice(1) } }));
  await expect(week(city, "F")).rejects.toThrow("pronóstico semanal incompleto");
});
