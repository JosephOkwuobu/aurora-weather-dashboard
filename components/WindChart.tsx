"use client";

import { WeatherResponse } from "@/types/weather";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

interface Props {
  weather: WeatherResponse;
}

export default function WindChart({
  weather,
}: Props) {
  const data = weather.hourly.time.slice(0, 24).map((time, index) => ({
    time: new Date(time).getHours().toString().padStart(2, "0") + ":00",
    wind:weather.hourly.wind_speed_10m[index] ,
  }));

  return (
    <div>
      <h3 className="mb-4 text-lg font-semibold text-white">
        💨 Wind Speed
      </h3>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="time"
              stroke="#A7F3D0"
              tick={{ fill: "#A7F3D0", fontSize: 12 }}
            />

            <Tooltip />

            <Bar
              dataKey="wind"
              fill="#16A34A"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}