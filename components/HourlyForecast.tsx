"use client";
import Card from "./ui/Card";

import { WeatherResponse } from "@/types/weather";

import {
  getWeatherCondition,
  getWeatherIcon,
} from "@/lib/utils";

import usePreferences from "@/hooks/usePreferences";

import {
  formatTemperature,
  formatTime,
} from "@/lib/format";

interface HourlyForecastProps {
  weather: WeatherResponse;
}

export default function HourlyForecast({
  weather,
}: HourlyForecastProps) {
  const { preferences } = usePreferences();

  return (
    <section className="rounded-3xl border border-[#2E5A49] bg-[#163328] p-8 shadow-xl">
      <h2 className="mb-6 text-2xl font-bold text-white">
        24-Hour Forecast
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-2">

        {weather.hourly.time.slice(0, 24).map((time, index) => (
          <div
            key={time}
            className="min-w-[130px] rounded-2xl bg-[#214638] p-4 text-center transition hover:bg-[#2E5A49]"
          >
            {/* Time */}

            <p className="text-sm text-gray-300">
              {formatTime(
                time,
                preferences.time
              )}
            </p>

            {/* Icon */}

            <div className="my-4 text-4xl">
              {getWeatherIcon(
                weather.hourly.weather_code[index]
              )}
            </div>

            {/* Temperature */}

            <p className="text-xl font-bold text-white">
              {formatTemperature(
                weather.hourly.temperature_2m[index],
                preferences.temperature
              )}
            </p>

            {/* Condition */}

            <p className="mt-2 text-xs text-gray-400">
              {getWeatherCondition(
                weather.hourly.weather_code[index]
              )}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}