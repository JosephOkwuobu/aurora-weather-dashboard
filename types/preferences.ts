export interface UserPreferences {
  temperature: "celsius" | "fahrenheit";
  wind: "kmh" | "mph";
  time: "12h" | "24h";
  theme: "light" | "dark" | "system";
}