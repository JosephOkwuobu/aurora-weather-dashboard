const BASE_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

export async function getAirQuality(
  latitude: number,
  longitude: number
) {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),

    current: [
      "european_aqi",
      "pm2_5",
      "pm10",
      "carbon_monoxide",
      "nitrogen_dioxide",
      "ozone",
      "sulphur_dioxide",
    ].join(","),

    timezone: "auto",
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch air quality");
  }

  return response.json();
}