import { SearchLocationResult } from "@/types/location";

interface OpenMeteoResult {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface OpenMeteoResponse {
  results?: OpenMeteoResult[];
}

export async function searchLocation(
  query: string
): Promise<SearchLocationResult[]> {
  if (!query.trim()) return [];

  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      query
    )}&count=5&language=en&format=json`
  );

  if (!response.ok) {
    throw new Error("Failed to search locations");
  }

  const data: OpenMeteoResponse = await response.json();

  return (
    data.results?.map((item) => ({
      id: item.id,
      name: item.name,
      country: item.country,
      latitude: item.latitude,
      longitude: item.longitude,
    })) ?? []
  );
}