// Precarga exclusiva del proceso de la CLI: ninguna petición sale a internet.
import { homedir } from "node:os";
import { daily, lima, madrid } from "./fixtures";

if (homedir() !== process.env.WEATHER_TEST_HOME) throw new Error("Directorio de prueba no aislado");

globalThis.fetch = Object.assign(async (input: Parameters<typeof fetch>[0]) => {
  const url = new URL(input instanceof Request ? input.url : input);
  const p = url.searchParams;
  if (url.origin + url.pathname === "https://geocoding-api.open-meteo.com/v1/search") {
    return Response.json({ results: [madrid, lima].filter(c => c.name === p.get("name")) });
  }
  if (url.origin + url.pathname === "https://api.open-meteo.com/v1/forecast") {
    const city = [madrid, lima].find(c => String(c.latitude) === p.get("latitude") && String(c.longitude) === p.get("longitude"));
    if (city === madrid && process.env.WEATHER_TEST_FAIL_MADRID === "1") return new Response(null, { status: 503 });
    if (city && p.has("daily")) return Response.json({ daily });
    if (city && p.get("current") === "temperature_2m") {
      return Response.json({ current: { temperature_2m: p.get("temperature_unit") === "fahrenheit" ? 68 : 20 } });
    }
  }
  throw new Error(`Petición inesperada: ${url}`);
}, { preconnect: globalThis.fetch.preconnect });
