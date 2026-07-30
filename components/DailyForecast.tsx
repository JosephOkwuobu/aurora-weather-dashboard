"use client";

import { WeatherResponse } from "@/types/weather";

import {
  getWeatherCondition,
  getWeatherIcon,
} from "@/lib/utils";

import usePreferences from "@/hooks/usePreferences";

import { formatTemperature } from "@/lib/format";

interface DailyForecastProps {
  weather: WeatherResponse;
}

export default function DailyForecast({
  weather,
}: DailyForecastProps) {
  const { preferences } = usePreferences();

  return (
    <section className="rounded-3xl border border-[#2E5A49] bg-[#163328] p-8 shadow-xl">
      <h2 className="mb-6 text-2xl font-bold text-white">
        10-Day Forecast
      </h2>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {weather.daily.time.map((day, index) => (
          <div
            key={day}
            className="rounded-2xl bg-[#214638] p-5 text-center transition hover:bg-[#2E5A49]"
          >
            {/* Day */}

            <p className="text-sm font-medium text-gray-300">
              {new Date(day).toLocaleDateString([], {
                weekday: "short",
              })}
            </p>

            {/* Icon */}

            <div className="my-4 text-5xl">
              {getWeatherIcon(
                 weather.daily.weather_code[index]
              )}
            </div>

            {/* Condition */}

            <p className="text-sm text-gray-400">
              {getWeatherCondition(
                weather.daily.weather_code[index]
              )}
            </p>

            {/* Max Temp */}

            <p className="mt-4 text-2xl font-bold text-white">
              {formatTemperature(
                weather.daily.temperature_2m_max[index],
                preferences.temperature
              )}
            </p>

            {/* Min Temp */}

            <p className="text-sm text-gray-400">
              {formatTemperature(
                weather.daily.temperature_2m_min[index],
                preferences.temperature
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}