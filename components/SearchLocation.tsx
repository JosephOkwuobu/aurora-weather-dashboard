"use client";

import { useState } from "react";
import { searchLocation } from "@/lib/search";
import { SearchLocationResult } from "@/types/location";
import { useRouter } from "next/navigation";

export default function SearchLocation() {
    const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchLocationResult[]>([]);

  async function handleSearch(value: string) {
    setQuery(value);

    if (value.length < 2) {
      setResults([]);
      return;
    }

    try {
      const data = await searchLocation(value);
      setResults(data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="relative w-full max-w-md">
      <input
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search city..."
        className="w-full rounded-xl border border-[#2E5A49] bg-[#214638] px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3FA34D]"
      />

      {results.length > 0 && (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-[#2E5A49] bg-[#163328] shadow-xl">
          {results.map((location) => (
            <button
  key={location.id}
  onClick={() =>
    router.push(
      `/location/${encodeURIComponent(location.name.toLowerCase())}?lat=${location.latitude}&lon=${location.longitude}`
    )
  }
  className="block w-full px-4 py-3 text-left text-white hover:bg-[#214638]"
>
  <div className="font-medium">
    {location.name}
  </div>

  <div className="text-sm text-gray-400">
    {location.country}
  </div>
</button>
          ))}
        </div>
      )}
    </div>
  );
}