import { findCity } from "../api/geocoding";
import { ask } from "../presentation/input";
import { append, key } from "../storage/citiesStorage";
import type { State } from "../storage/settingsStorage";
import { color } from "../utils/colors";

export async function addCity(state: State) {
  const name = await ask("Nombre de la ciudad: ");
  if (!name) return state;
  const city = await findCity(name);
  if (!city) { console.log("No se encontraron ciudades."); return state; }
  if (state.cities.some(c => key(c) === key(city))) {
    console.log("La ciudad ya está guardada.");
    return state;
  }
  if (!/^(s|sí|si)$/iu.test(await ask(`¿Agregar ${city.label}? [s/N]: `))) return state;
  const next = await append(state, city);
  console.log(color("Ciudad guardada.", "green"));
  return next;
}
