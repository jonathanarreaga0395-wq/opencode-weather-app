import { expect, test } from "bun:test";
import { isolatedCli } from "../helpers/cli";

const cli = isolatedCli();

test("guarda coordenadas, unidad y ciudad predeterminada entre ejecuciones", async () => {
  expect(await cli.preferences().exists()).toBe(false);
  expect(await cli.run(["3", "Madrid", "s", "3", "Lima", "s", "5", "2", "8", "f", "9"])).toMatchObject({ err: "", code: 0 });
  expect(await cli.preferences().json()).toEqual({
    cities: [
      { label: "Madrid, España", latitude: 40.42, longitude: -3.7 },
      { label: "Lima, Perú", latitude: -12.05, longitude: -77.04 },
    ], preferred: "-12.05,-77.04", unit: "F",
  });
  const { out, err, code } = await cli.run(["1", "9"]);
  expect({ err, code }).toEqual({ err: "", code: 0 });
  expect(out).toContain("Lima, Perú: 68 °F");
  expect(out).not.toContain("Madrid, España:");
});

test("reasigna la predeterminada al eliminarla y la limpia al quitar la última", async () => {
  expect(await cli.run(["3", "Madrid", "s", "3", "Lima", "s", "4", "1", "9"])).toMatchObject({ err: "", code: 0 });
  expect(await cli.preferences().json()).toMatchObject({ preferred: "-12.05,-77.04" });
  expect(await cli.run(["4", "1", "9"])).toMatchObject({ err: "", code: 0 });
  expect(await cli.preferences().json()).toEqual({ cities: [], preferred: null, unit: "C" });
});
