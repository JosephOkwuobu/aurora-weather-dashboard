"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import SearchLocation from "./SearchLocation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      {/* Logo */}
      <div>
        <Link href="/">
          <h1 className="text-3xl font-bold text-white transition hover:text-green-300">
            🌦 Aurora Weather
          </h1>
        </Link>

        <p className="mt-1 text-sm text-gray-400">
          Real-time forecasts powered by Open-Meteo
        </p>
      </div>

      {/* Right Side */}
      <div className="flex flex-wrap items-center gap-4">
        <SearchLocation />

        <Link
          href="/"
          className={`rounded-xl px-4 py-2 transition ${
            pathname === "/"
              ? "bg-green-600 text-white"
              : "border border-[#2E5A49] text-white hover:bg-[#214638]"
          }`}
        >
          Dashboard
        </Link>

        <Link
          href="/settings"
          className={`rounded-xl px-4 py-2 transition ${
            pathname === "/settings"
              ? "bg-green-600 text-white"
              : "border border-[#2E5A49] text-white hover:bg-[#214638]"
          }`}
        >
          ⚙️ Settings
        </Link>
      </div>
    </header>
  );
}