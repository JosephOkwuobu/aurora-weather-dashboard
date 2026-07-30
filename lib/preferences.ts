import { UserPreferences } from "@/types/preferences";

const STORAGE_KEY = "aurora_preferences";

const defaultPreferences: UserPreferences = {
  temperature: "celsius",
  wind: "kmh",
  time: "12h",
  theme: "dark",
};

export function getPreferences(): UserPreferences {
  if (typeof window === "undefined") {
    return defaultPreferences;
  }

  const saved = localStorage.getItem(STORAGE_KEY);

  return saved
    ? JSON.parse(saved)
    : defaultPreferences;
}

export function savePreferences(
  preferences: UserPreferences
) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(preferences)
  );
}