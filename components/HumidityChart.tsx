"use client";

import { WeatherResponse } from "@/types/weather";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

interface Props {
  weather: WeatherResponse;
}

export default function HumidityChart({
  weather,
}: Props) {
  const data = weather.hourly.time.slice(0, 24).map((time, index) => ({
    time: new Date(time).getHours().toString().padStart(2, "0") + ":00",
    humidity: weather.hourly.relative_humidity_2m[index],
  }));

  return (
    <div>
      <h3 className="mb-4 text-lg font-semibold text-white">
        💧 Humidity
      </h3>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis
              dataKey="time"
              stroke="#A7F3D0"
              tick={{ fill: "#A7F3D0", fontSize: 12 }}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="humidity"
              stroke="#22C55E"
              fill="#14532D"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}