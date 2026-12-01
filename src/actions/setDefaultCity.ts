import { key } from "../storage/citiesStorage";
import { save, type State } from "../storage/settingsStorage";
import { selectCity } from "./listCities";

export async function setDefaultCity(state: State) {
  const city = await selectCity(state);
  return city ? save({ ...state, preferred: key(city) }) : state;
}
