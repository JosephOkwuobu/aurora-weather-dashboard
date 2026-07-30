"use client";

import { AirQualityResponse } from "@/types/air-quality";

import {
  getAQILabel,
  getAQIColor,
} from "@/lib/airQualityUtils";

interface AirQualityCardProps {
  air: AirQualityResponse;
}

export default function AirQualityCard({
  air,
}: AirQualityCardProps) {
  const aqi = air.current.european_aqi;

  return (
    <section className="rounded-3xl border border-[#2E5A49] bg-[#163328] p-8 shadow-xl">
      <h2 className="mb-6 text-2xl font-bold text-white">
        🌿 Air Quality
      </h2>

      {/* AQI Score */}

      <div className="text-center">
        <p
          className={`text-6xl font-bold ${getAQIColor(aqi)}`}
        >
          {aqi}
        </p>

        <p className="mt-2 text-xl text-gray-300">
          {getAQILabel(aqi)}
        </p>
      </div>

      {/* Pollutants */}

      <div className="mt-8 grid grid-cols-2 gap-4">

        <div className="rounded-xl bg-[#214638] p-4">
          <p className="text-sm text-gray-400">PM2.5</p>
          <p className="mt-2 text-xl font-semibold text-white">
            {air.current.pm2_5} µg/m³
          </p>
        </div>

        <div className="rounded-xl bg-[#214638] p-4">
          <p className="text-sm text-gray-400">PM10</p>
          <p className="mt-2 text-xl font-semibold text-white">
            {air.current.pm10} µg/m³
          </p>
        </div>

        <div className="rounded-xl bg-[#214638] p-4">
          <p className="text-sm text-gray-400">Ozone</p>
          <p className="mt-2 text-xl font-semibold text-white">
            {air.current.ozone} µg/m³
          </p>
        </div>

        <div className="rounded-xl bg-[#214638] p-4">
          <p className="text-sm text-gray-400">NO₂</p>
          <p className="mt-2 text-xl font-semibold text-white">
            {air.current.nitrogen_dioxide} µg/m³
          </p>
        </div>

        <div className="rounded-xl bg-[#214638] p-4">
          <p className="text-sm text-gray-400">CO</p>
          <p className="mt-2 text-xl font-semibold text-white">
            {air.current.carbon_monoxide} µg/m³
          </p>
        </div>

        <div className="rounded-xl bg-[#214638] p-4">
          <p className="text-sm text-gray-400">SO₂</p>
          <p className="mt-2 text-xl font-semibold text-white">
            {air.current.sulphur_dioxide} µg/m³
          </p>
        </div>

      </div>

      {/* Health Advice */}

      <div className="mt-8 rounded-2xl bg-[#214638] p-5">
        <h3 className="mb-2 text-lg font-semibold text-white">
          Health Advice
        </h3>

        <p className="text-sm text-gray-300">
          {aqi <= 20 &&
            "Air quality is excellent. Enjoy outdoor activities."}

          {aqi > 20 &&
            aqi <= 40 &&
            "Air quality is good. No precautions are needed."}

          {aqi > 40 &&
            aqi <= 60 &&
            "Moderate air quality. Sensitive individuals should limit prolonged outdoor activity."}

          {aqi > 60 &&
            aqi <= 80 &&
            "Poor air quality. Consider reducing strenuous outdoor exercise."}

          {aqi > 80 &&
            "Very poor air quality. Stay indoors if possible and wear a mask outdoors."}
        </p>
      </div>
    </section>
  );
}