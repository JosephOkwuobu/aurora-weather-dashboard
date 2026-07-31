import Link from "next/link";
import { } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#0B1F17]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 text-center text-gray-400 md:flex-row">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Aurora Weather
          </h3>

          <p className="text-sm">
            Beautiful weather forecasts powered by Open-Meteo.
          </p>
        </div>

        <div className="flex gap-6">
          <Link href="/">
            Dashboard
          </Link>

          <Link href="/settings">
            Settings
          </Link>

          
        </div>

        <div className="text-sm">
          © {new Date().getFullYear()} Aurora Weather
        </div>
      </div>
    </footer>
  );
}