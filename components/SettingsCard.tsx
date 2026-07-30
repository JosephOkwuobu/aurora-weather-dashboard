"use client";

import { useEffect, useState } from "react";

import {
  getPreferences,
  savePreferences,
} from "@/lib/preferences";

import { UserPreferences } from "@/types/preferences";

export default function SettingsCard() {
  const [preferences, setPreferences] =
    useState<UserPreferences | null>(null);

  useEffect(() => {
    setPreferences(getPreferences());
  }, []);

  function updatePreference<K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) {
    if (!preferences) return;

    const updated: UserPreferences = {
      ...preferences,
      [key]: value,
    };

    setPreferences(updated);
    savePreferences(updated);
  }

  if (!preferences) {
    return (
      <section className="rounded-3xl border border-[#2E5A49] bg-[#163328] p-8 text-white">
        Loading settings...
      </section>
    );
  }

  const active =
    "rounded-lg bg-[#3FA34D] px-4 py-2 text-white transition";

  const inactive =
    "rounded-lg bg-[#214638] px-4 py-2 text-gray-300 hover:bg-[#2E5A49] transition";

  return (
    <section className="rounded-3xl border border-[#2E5A49] bg-[#163328] p-8 shadow-xl">
      <h2 className="mb-8 text-3xl font-bold text-white">
        Settings
      </h2>

      <div className="space-y-8">

        {/* Temperature */}

        <div className="flex items-center justify-between">
          <span className="text-gray-300">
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
          <span className="text-gray-300">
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
          <span className="text-gray-300">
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
          <span className="text-gray-300">
            Theme
          </span>

          <div className="flex gap-2">

            <button
              onClick={() =>
                updatePreference("theme", "dark")
              }
              className={
                preferences.theme === "dark"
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
                preferences.theme === "light"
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
                preferences.theme === "system"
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