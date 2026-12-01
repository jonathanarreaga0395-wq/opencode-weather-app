import { addCity } from "../actions/addCity";
import { getWeather, getWeek } from "../actions/getWeather";
import { removeCity } from "../actions/removeCity";
import { setDefaultCity } from "../actions/setDefaultCity";
import { save, type State } from "../storage/settingsStorage";
import type { MenuOption } from "../types/MenuOption";
import { cyan } from "../utils/colors";
import { message } from "../utils/format";
import { ask, eof } from "./input";
import { reportError } from "./output";

function choices(state: State): Record<MenuOption, string> {
  return {
    "1": "Clima de ciudad default",
    "2": `Clima de todas las ciudades (${state.cities.length})`,
    "3": "Buscar y agregar ciudad",
    "4": "Eliminar ciudad",
    "5": "Establecer ciudad default",
    "6": "Pronóstico de los próximos 7 días",
    "8": `Ajustes (°${state.unit})`,
    "9": "Salir",
  };
}

export async function runMenu(state: State) {
  const bar = cyan("═".repeat(40));
  while (true) {
    const options = choices(state);
    const rows = Object.entries(options).map(([n, label]) => `  ${cyan(`${n}.`)} ${label}`);
    console.log(`\n${bar}\n         ${cyan("WEATHER CLI")}\n${bar}\n${rows.join("\n")}\n${bar}`);
    const option = await ask("  Selecciona una opción: ");
    try {
      if (!Object.hasOwn(options, option)) { reportError("Opción no válida."); continue; }
      if (option === "9") return;
      if (option === "3") state = await addCity(state);
      else if (option === "8") {
        const unit = (await ask("Unidad de temperatura (C/F): ")).toUpperCase();
        if (unit === "C" || unit === "F") state = await save({ ...state, unit });
        else reportError("Unidad no válida.");
      } else if (!state.cities.length) console.log("Agrega una ciudad con la opción 3.");
      else if (option === "1" || option === "2") await getWeather(state, option === "2");
      else if (option === "4") state = await removeCity(state);
      else if (option === "5") state = await setDefaultCity(state);
      else if (option === "6") await getWeek(state);
    } catch (error) {
      if (error === eof) throw error;
      reportError(`No se pudo completar la operación: ${message(error)}`);
    }
  }
}
