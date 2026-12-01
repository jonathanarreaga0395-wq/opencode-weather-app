export const madrid = { name: "Madrid", country: "España", latitude: 40.42, longitude: -3.7 };
export const lima = { name: "Lima", country: "Perú", latitude: -12.05, longitude: -77.04 };
export const daily = {
  time: Array.from({ length: 7 }, (_, i) => `2026-11-${20 + i}`),
  weather_code: [0, 3, 45, 61, 63, 65, 999],
  temperature_2m_min: Array(7).fill(5),
  temperature_2m_max: Array(7).fill(12),
  precipitation_probability_max: [0, 10, 20, 30, 40, 50, null],
};
