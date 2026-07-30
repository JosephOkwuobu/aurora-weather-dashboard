import { LocationResponse } from "@/types/location";

export async function getLocation(
  latitude: number,
  longitude: number
): Promise<LocationResponse> {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=jsonv2`,
    {
      headers: {
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch location");
  }

  const data = await response.json();

  return {
    city:
      data.address.city ||
      data.address.town ||
      data.address.village ||
      "Unknown",
    country: data.address.country || "",
  };
}