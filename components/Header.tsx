import Link from "next/link";
import SearchLocation from "./SearchLocation";

export default function Header() {
  return (
    <header className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-white">
          Aurora Weather
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <SearchLocation />

        <Link
          href="/settings"
          className="rounded-lg border border-[#2E5A49] px-4 py-2 text-white hover:bg-[#214638]"
        >
          ⚙️ Settings
        </Link>
      </div>
    </header>
  );
}