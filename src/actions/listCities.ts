import { key } from "../storage/citiesStorage";
import type { State } from "../storage/settingsStorage";
import { ask } from "../presentation/input";
import { reportError } from "../presentation/output";
import { cyan } from "../utils/colors";

export function listCities(state: State) {
  state.cities.forEach((c, i) => console.log(`${cyan(`${i + 1}.`)} ${c.label}${key(c) === state.preferred ? " (default)" : ""}`));
}

export async function selectCity(state: State, allowDefault = false) {
  listCities(state);
  const answer = await ask(allowDefault ? "Selecciona una ciudad (Enter: predeterminada): " : "Selecciona una ciudad: ");
  const city = allowDefault && !answer
    ? state.cities.find(c => key(c) === state.preferred)
    : state.cities[Number(answer) - 1];
  if (!city) reportError("Ciudad no válida.");
  return city;
}
