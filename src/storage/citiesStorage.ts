import type { City } from "../types/City";
import { save, type State } from "./settingsStorage";

export const key = (city: City) => `${city.latitude},${city.longitude}`;

export function append(state: State, city: City) {
  return save({ ...state, cities: [...state.cities, city], preferred: state.preferred ?? key(city) });
}

export function remove(state: State, city: City) {
  const cities = state.cities.filter(c => key(c) !== key(city));
  const preferred = state.preferred !== key(city) ? state.preferred : cities[0] ? key(cities[0]) : null;
  return save({ ...state, cities, preferred });
}
