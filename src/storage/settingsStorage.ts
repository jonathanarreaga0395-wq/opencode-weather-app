import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import type { City } from "../types/City";
import type { Unit } from "../types/Weather";

export type State = { cities: City[]; preferred: string | null; unit: Unit };
const dir = join(homedir(), ".weather-cli");
const file = join(dir, "preferencias.json");

export async function load(): Promise<State> {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT")
      return { cities: [], preferred: null, unit: "C" };
    throw error;
  }
}

export async function save(next: State): Promise<State> {
  await mkdir(dir, { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await writeFile(tmp, JSON.stringify(next, null, 2));
  await rename(tmp, file);
  return next;
}
