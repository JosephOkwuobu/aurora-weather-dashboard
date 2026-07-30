"use client";

import { useEffect, useState } from "react";

import HeroCard from "./HeroCard";
import HourlyForecast from "./HourlyForecast";
import DailyForecast from "./DailyForecast";
import SavedLocations from "./SavedLocations";
import AirQualityCard from "./AirQualityCard";

import { getCurrentLocation } from "@/lib/geolocation";
import { getWeather } from "@/lib/weather";
import { getLocation } from "@/lib/location";
import { getAirQuality } from "@/lib/airQuality";

import { WeatherResponse } from "@/types/weather";
import { LocationResponse } from "@/types/location";
import { AirQualityResponse } from "@/types/air-quality";

import dynamic from "next/dynamic";

import WeatherAnalytics from "./WeatherAnalytics";

const WeatherMap = dynamic(
  () => import("./WeatherMap"),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-3xl border border-[#2E5A49] bg-[#163328] p-8 text-white">
        Loading map...
      </div>
    ),
  }
);

interface WeatherDashboardProps {
  latitude?: number;
  longitude?: number;
}

export default function WeatherDashboard({
  latitude,
  longitude,
}: WeatherDashboardProps) {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [location, setLocation] = useState<LocationResponse | null>(null);
  const [air, setAir] = useState<AirQualityResponse | null>(null);

  const [loading, setLoading] = useState(true);

  const [coordinates, setCoordinates] = useState({
    latitude: 0,
    longitude: 0,
  });

  useEffect(() => {
    async function loadData() {
      try {
        let lat = latitude;
        let lon = longitude;

        if (lat === undefined || lon === undefined) {
          const position = await getCurrentLocation();

          lat = position.coords.latitude;
          lon = position.coords.longitude;
        }

        setCoordinates({
          latitude: lat,
          longitude: lon,
        });

        const [weatherData, locationData, airData] =
          await Promise.all([
            getWeather(lat, lon),
            getLocation(lat, lon),
            getAirQuality(lat, lon),
          ]);

        setWeather(weatherData);
        setLocation(locationData);
        setAir(airData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [latitude, longitude]);

  if (loading || !weather || !location || !air) {
    return (
      <div className="rounded-3xl bg-[#163328] p-8 text-white shadow-xl">
        Loading weather...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <HeroCard
        weather={weather}
        location={location}
        latitude={coordinates.latitude}
        longitude={coordinates.longitude}
      />

      <HourlyForecast weather={weather} />

      <WeatherAnalytics weather={weather} />

      <DailyForecast weather={weather} />

      <div className="grid gap-8 lg:grid-cols-3">

        <div className="lg:col-span-1">
          <AirQualityCard air={air} />
        </div>

        <div className="lg:col-span-2">
          <SavedLocations />
        </div>

      </div>

      {/* Weather Map goes here */}
      <WeatherMap
        latitude={coordinates.latitude}
         longitude={coordinates.longitude}
         location={location}
          weather={weather}
        />

    </div>
  );
}