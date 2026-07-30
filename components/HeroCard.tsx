"use client";

import Card from "./ui/Card";

import { WeatherResponse } from "@/types/weather";
import { LocationResponse } from "@/types/location";

import {
  getWeatherCondition,
  getWeatherIcon,
} from "@/lib/utils";

interface HeroCardProps {
  weather: WeatherResponse;
  location: LocationResponse;
  latitude?: number;
  longitude?: number;
}

export default function HeroCard({
  weather,
  location,
}: HeroCardProps) {
  const current = weather.current;
  const daily = weather.daily;

  return (
    <Card className="text-white">
      <div className="flex flex-col items-center text-center">

        {/* Location */}
        <p className="text-lg text-emerald-300">
          📍 {location.city}, {location.country}
        </p>

        {/* Weather Icon */}
        <div className="mt-6 text-7xl">
          {getWeatherIcon(current.weather_code)}
        </div>

        {/* Temperature */}
        <h1 className="mt-4 text-7xl font-bold">
          {Math.round(current.temperature_2m)}°
        </h1>

        {/* Condition */}
        <p className="mt-2 text-2xl text-gray-300">
          {getWeatherCondition(current.weather_code)}
        </p>

        {/* Feels Like */}
        <p className="mt-2 text-gray-400">
          Feels like{" "}
          <span className="font-semibold text-white">
            {Math.round(current.apparent_temperature)}°
          </span>
        </p>
      </div>

      {/* Weather Stats */}
      <div className="mt-10 grid grid-cols-2 gap-4">

        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-gray-400">💨 Wind</p>
          <p className="mt-2 text-xl font-semibold">
            {Math.round(current.wind_speed_10m)} km/h
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-gray-400">💧 Humidity</p>
          <p className="mt-2 text-xl font-semibold">
            {current.relative_humidity_2m}%
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-gray-400">🌅 Sunrise</p>
          <p className="mt-2 text-xl font-semibold">
            {new Date(daily.sunrise[0]).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-gray-400">🌇 Sunset</p>
          <p className="mt-2 text-xl font-semibold">
            {new Date(daily.sunset[0]).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

      </div>
    </Card>
  );
}