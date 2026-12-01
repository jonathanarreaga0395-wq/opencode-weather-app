import { closeInput, eof } from "./presentation/input";
import { runMenu } from "./presentation/menu";
import { reportError } from "./presentation/output";
import { load } from "./storage/settingsStorage";
import { message } from "./utils/format";

try {
  await runMenu(await load());
} catch (error) {
  if (error !== eof) {
    reportError(`No se pudo iniciar la aplicación: ${message(error)}`);
    process.exitCode = 1;
  }
} finally {
  closeInput();
}
