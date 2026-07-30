import Header from "@/components/Header";
import WeatherDashboard from "@/components/WeatherDashboard";

interface Props {
  searchParams: Promise<{
    lat?: string;
    lon?: string;
  }>;
}

export default async function LocationPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#0B1F17] p-8">
      <Header />

      <WeatherDashboard
        latitude={Number(params.lat)}
        longitude={Number(params.lon)}
      />
    </main>
  );
}