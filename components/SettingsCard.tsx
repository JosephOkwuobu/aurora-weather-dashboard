"use client";

import { useState } from "react";
import { useTheme } from "next-themes";

import {
  getPreferences,
  savePreferences,
} from "@/lib/preferences";

import { UserPreferences } from "@/types/preferences";

export default function SettingsCard() {
  const { theme, setTheme } = useTheme();

  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    getPreferences()
  );

  function updatePreference<K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) {
    const updated: UserPreferences = {
      ...preferences,
      [key]: value,
    };

    setPreferences(updated);
    savePreferences(updated);

    // Actually switch the website theme
    if (key === "theme") {
      setTheme(value as "light" | "dark" | "system");
    }
  }

  const active =
    "rounded-xl bg-green-600 px-4 py-2 text-white transition";

  const inactive =
    "rounded-xl border border-[#2E5A49] bg-[#214638] px-4 py-2 text-gray-300 transition hover:bg-[#2E5A49]";

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl transition-colors dark:border-[#2E5A49] dark:bg-[#163328]">
      <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
        Settings
      </h2>

      <div className="space-y-8">

        {/* Temperature */}

        <div className="flex items-center justify-between">
          <span className="text-gray-700 dark:text-gray-300">
            Temperature
          </span>

          <div className="flex gap-2">
            <button
              onClick={() =>
                updatePreference("temperature", "celsius")
              }
              className={
                preferences.temperature === "celsius"
                  ? active
                  : inactive
              }
            >
              °C
            </button>

            <button
              onClick={() =>
                updatePreference("temperature", "fahrenheit")
              }
              className={
                preferences.temperature === "fahrenheit"
                  ? active
                  : inactive
              }
            >
              °F
            </button>
          </div>
        </div>

        {/* Wind */}

        <div className="flex items-center justify-between">
          <span className="text-gray-700 dark:text-gray-300">
            Wind Speed
          </span>

          <div className="flex gap-2">
            <button
              onClick={() =>
                updatePreference("wind", "kmh")
              }
              className={
                preferences.wind === "kmh"
                  ? active
                  : inactive
              }
            >
              km/h
            </button>

            <button
              onClick={() =>
                updatePreference("wind", "mph")
              }
              className={
                preferences.wind === "mph"
                  ? active
                  : inactive
              }
            >
              mph
            </button>
          </div>
        </div>

        {/* Time */}

        <div className="flex items-center justify-between">
          <span className="text-gray-700 dark:text-gray-300">
            Time Format
          </span>

          <div className="flex gap-2">
            <button
              onClick={() =>
                updatePreference("time", "24h")
              }
              className={
                preferences.time === "24h"
                  ? active
                  : inactive
              }
            >
              24h
            </button>

            <button
              onClick={() =>
                updatePreference("time", "12h")
              }
              className={
                preferences.time === "12h"
                  ? active
                  : inactive
              }
            >
              12h
            </button>
          </div>
        </div>

        {/* Theme */}

        <div className="flex items-center justify-between">
          <span className="text-gray-700 dark:text-gray-300">
            Theme
          </span>

          <div className="flex gap-2">

            <button
              onClick={() =>
                updatePreference("theme", "dark")
              }
              className={
                theme === "dark"
                  ? active
                  : inactive
              }
            >
              🌙 Dark
            </button>

            <button
              onClick={() =>
                updatePreference("theme", "light")
              }
              className={
                theme === "light"
                  ? active
                  : inactive
              }
            >
              ☀️ Light
            </button>

            <button
              onClick={() =>
                updatePreference("theme", "system")
              }
              className={
                theme === "system"
                  ? active
                  : inactive
              }
            >
              💻 System
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}