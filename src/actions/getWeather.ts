import { current, week } from "../api/weather";
import { reportError, showWeek } from "../presentation/output";
import { key } from "../storage/citiesStorage";
import type { State } from "../storage/settingsStorage";
import { message, temperature } from "../utils/format";
import { selectCity } from "./listCities";

export async function getWeather(state: State, all: boolean) {
  for (const city of state.cities) {
    if (!all && key(city) !== state.preferred) continue;
    try {
      console.log(`${city.label}: ${temperature(await current(city, state.unit), state.unit)}`);
    } catch (error) {
      reportError(`${city.label}: no se pudo obtener el clima (${message(error)}).`);
    }
  }
}

export async function getWeek(state: State) {
  const city = state.cities.length === 1 ? state.cities[0] : await selectCity(state, true);
  if (city) showWeek(city.label, await week(city, state.unit), state.unit);
}
