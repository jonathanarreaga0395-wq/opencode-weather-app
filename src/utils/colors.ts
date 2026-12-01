const palette = { cyan: 36, yellow: 33, green: 32, red: 31 } as const;
export function color(text: string, tone: keyof typeof palette, stream: NodeJS.WriteStream = process.stdout) {
  return stream.isTTY && !process.env.NO_COLOR && process.env.TERM !== "dumb"
    ? `\x1b[${palette[tone]}m${text}\x1b[0m` : text;
}
export const cyan = (text: string) => color(text, "cyan");
