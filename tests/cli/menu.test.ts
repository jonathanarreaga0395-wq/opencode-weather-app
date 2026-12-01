import { expect, test } from "bun:test";
import { isolatedCli } from "../helpers/cli";

const cli = isolatedCli();

test("muestra el menú en español, recupera entradas inválidas y sale con 9", async () => {
  const { out, err, code } = await cli.run(["7", "1", "8", "K", "9", "7"]);
  expect(out.match(/^\s*\d\. .+$/gm)?.slice(0, 8).map(s => s.trim())).toEqual([
    "1. Clima de ciudad default", "2. Clima de todas las ciudades (0)", "3. Buscar y agregar ciudad",
    "4. Eliminar ciudad", "5. Establecer ciudad default", "6. Pronóstico de los próximos 7 días", "8. Ajustes (°C)", "9. Salir",
  ]);
  expect(err.match(/Opción no válida/g)).toHaveLength(1);
  expect(err).toContain("Unidad no válida");
  expect(out).toContain("Agrega una ciudad con la opción 3");
  expect(code).toBe(0);
});

test("fin de entrada durante una pregunta termina sin error", async () => {
  expect(await cli.run(["3"])).toMatchObject({ code: 0, err: "" });
});

test("busca, confirma, evita duplicados y consulta el clima y la semana", async () => {
  const { out, err, code } = await cli.run(["3", "Nada", "3", "Lima", "n", "3", "Madrid", "sí", "3", "Madrid", "1", "6", "9"]);
  expect({ err, code }).toEqual({ err: "", code: 0 });
  expect(out).toContain("No se encontraron ciudades");
  expect(out).toContain("La ciudad ya está guardada");
  expect(out).toContain("Madrid, España: 20 °C");
  expect(out).toContain("Pronóstico de 7 días: Madrid, España");
  expect(out.match(/ \| Mín /g)).toHaveLength(7);
  expect(out).toContain("Despejado | Mín 5 °C | Máx 12 °C | Precip. 0 %");
  expect(out).toContain("Sin descripción | Mín 5 °C | Máx 12 °C | Precip. —");
  expect((await cli.preferences().json()).cities).toHaveLength(1);
});

test("un error en la primera ciudad no impide consultar la siguiente", async () => {
  const { out, err, code } = await cli.run(["3", "Madrid", "s", "3", "Lima", "s", "2", "9"], true);
  expect(err).toContain("Madrid, España: no se pudo obtener el clima (Open-Meteo respondió con HTTP 503)");
  expect(out).toContain("Lima, Perú: 20 °C");
  expect(code).toBe(0);
});
