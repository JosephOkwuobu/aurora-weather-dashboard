"use client";

import { WeatherResponse } from "@/types/weather";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
} from "recharts";

interface Props {
  weather: WeatherResponse;
}

export default function TemperatureChart({
  weather,
}: Props) {
  const data = weather.hourly.time.slice(0, 24).map((time, index) => ({
    time: new Date(time).getHours().toString().padStart(2, "0") + ":00",
    temperature: weather.hourly.temperature_2m[index],
  }));

  return (
    <div>
      <h3 className="mb-4 text-lg font-semibold text-white">
        🌡 Temperature (Next 24 Hours)
      </h3>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="time"
              stroke="#A7F3D0"
              tick={{ fill: "#A7F3D0", fontSize: 12 }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#34D399"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}