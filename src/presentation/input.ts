import { createInterface } from "node:readline";

export const eof = Symbol("fin");
const input = createInterface({ input: process.stdin, crlfDelay: Infinity });
const lines = input[Symbol.asyncIterator]();
export const closeInput = () => input.close();

export async function ask(text: string) {
  process.stdout.write(text);
  const line = await lines.next();
  if (line.done) throw eof;
  return line.value.trim();
}
