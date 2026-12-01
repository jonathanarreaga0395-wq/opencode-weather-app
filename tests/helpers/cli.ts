import { afterEach, beforeEach } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

export function isolatedCli() {
  let home: string;
  beforeEach(async () => { home = await mkdtemp(join(tmpdir(), "weather-test-")); });
  afterEach(async () => { await rm(home, { recursive: true, force: true }); });
  return {
    preferences: () => Bun.file(join(home, ".weather-cli", "preferencias.json")),
    async run(lines: string[], failMadrid = false) {
      const proc = Bun.spawn([process.execPath, "--preload", join(import.meta.dir, "offline.ts"), resolve(import.meta.dir, "../../src/index.ts")], {
        env: { ...process.env, HOME: home, USERPROFILE: home, WEATHER_TEST_HOME: home, WEATHER_TEST_FAIL_MADRID: failMadrid ? "1" : "0", NO_COLOR: "1" },
        stdin: new Blob(lines.length ? [lines.join("\n") + "\n"] : []), stdout: "pipe", stderr: "pipe",
      });
      const [out, err, code] = await Promise.all([new Response(proc.stdout).text(), new Response(proc.stderr).text(), proc.exited]);
      return { out, err, code };
    },
  };
}
