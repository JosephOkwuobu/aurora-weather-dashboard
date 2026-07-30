"use client";

import L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
} from "react-leaflet";

import Card from "./ui/Card";

import { LocationResponse } from "@/types/location";
import { WeatherResponse } from "@/types/weather";

import {
  getWeatherCondition,
  getWeatherIcon,
} from "@/lib/utils";

// Configure Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "/marker-icon-2x.png",
  iconUrl: "/marker-icon.png",
  shadowUrl: "/marker-shadow.png",
});

interface WeatherMapProps {
  latitude: number;
  longitude: number;
  location: LocationResponse;
  weather: WeatherResponse;
}

const markerIcon = new L.DivIcon({
  className: "custom-marker",
  html: `
    <div
      style="
        font-size:34px;
        text-align:center;
        line-height:34px;
      "
    >
      📍
    </div>
  `,
  iconSize: [40, 40],
});

export default function WeatherMap({
  latitude,
  longitude,
  location,
  weather,
}: WeatherMapProps) {
  return (
    <Card>
      <h2 className="mb-6 text-2xl font-bold text-white">
        🗺 Weather Map
      </h2>

      <div className="overflow-hidden rounded-2xl">
        <MapContainer
          center={[latitude, longitude]}
          zoom={11}
          scrollWheelZoom
          className="h-[500px] w-full"
        >
          <TileLayer
            attribution="© OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker
            position={[latitude, longitude]}
            icon={markerIcon}
          >
            <Popup>
              <div className="text-center">
                <div className="text-4xl">
                  {getWeatherIcon(
                    weather.current.weather_code
                  )}
                </div>

                <h3 className="font-bold">
                  {location.city}
                </h3>

                <p className="text-lg font-semibold">
                  {Math.round(
                    weather.current.temperature_2m
                  )}
                  °
                </p>

                <p>
                  {getWeatherCondition(
                    weather.current.weather_code
                  )}
                </p>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </Card>
  );
}