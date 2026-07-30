import { SavedLocation } from "@/types/saved-location";

const STORAGE_KEY = "aurora_saved_locations";

export function getSavedLocations(): SavedLocation[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export function saveLocation(location: SavedLocation) {
  const locations = getSavedLocations();

  const exists = locations.some(
    (item) =>
      item.latitude === location.latitude &&
      item.longitude === location.longitude
  );

  if (exists) return;

  const updated = [...locations, location].slice(0, 10);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
}

export function removeLocation(id: string) {
  const updated = getSavedLocations().filter(
    (item) => item.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
}