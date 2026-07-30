"use client";

import { WeatherResponse } from "@/types/weather";

import TemperatureChart from "./TemperatureChart";
import HumidityChart from "./HumidityChart";
import WindChart from "./WindChart";

interface Props {
  weather: WeatherResponse;
}

export default function WeatherAnalytics({
  weather,
}: Props) {
  return (
    <section className="rounded-3xl border border-[#2E5A49] bg-[#163328] p-8 shadow-xl">
      <h2 className="mb-8 text-2xl font-bold text-white">
        📈 Weather Analytics
      </h2>

      <div className="space-y-10">
        <TemperatureChart weather={weather} />
        <HumidityChart weather={weather} />
        <WindChart weather={weather} />
      </div>
    </section>
  );
}