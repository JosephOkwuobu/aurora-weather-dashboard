"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  getSavedLocations,
  removeLocation,
} from "@/lib/savedLocations";

import { SavedLocation } from "@/types/saved-location";

export default function SavedLocations() {
  const [locations, setLocations] = useState<SavedLocation[]>([]);

  useEffect(() => {
    setLocations(getSavedLocations());
  }, []);

  function handleDelete(id: string) {
    removeLocation(id);
    setLocations(getSavedLocations());
  }

  return (
    <section className="rounded-3xl border border-[#2E5A49] bg-[#163328] p-6 shadow-xl">
      <h2 className="mb-6 text-2xl font-semibold text-white">
        ⭐ Saved Locations
      </h2>

      {locations.length === 0 ? (
        <p className="text-gray-400">
          No saved locations yet.
        </p>
      ) : (
        <div className="space-y-3">
          {locations.map((location) => (
            <div
              key={location.id}
              className="flex items-center justify-between rounded-xl bg-[#214638] px-4 py-3"
            >
              <Link
                href={`/location/${location.city.toLowerCase()}?lat=${location.latitude}&lon=${location.longitude}`}
                className="flex-1"
              >
                <p className="font-medium text-white">
                  📍 {location.city}
                </p>

                <p className="text-sm text-gray-400">
                  {location.country}
                </p>
              </Link>

              <button
                onClick={() => handleDelete(location.id)}
                className="ml-4 text-red-400 transition hover:text-red-300"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}