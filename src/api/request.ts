export async function request(url: URL) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`Open-Meteo respondió con HTTP ${response.status}`);
  return response.json();
}
