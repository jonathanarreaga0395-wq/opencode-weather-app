import { remove } from "../storage/citiesStorage";
import type { State } from "../storage/settingsStorage";
import { selectCity } from "./listCities";

export async function removeCity(state: State) {
  const city = await selectCity(state);
  return city ? remove(state, city) : state;
}
