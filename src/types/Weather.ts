export type Unit = "C" | "F";

export type Daily = {
  time: string[];
  weather_code?: (number | null)[];
  temperature_2m_min?: (number | null)[];
  temperature_2m_max?: (number | null)[];
  precipitation_probability_max?: (number | null)[];
};
