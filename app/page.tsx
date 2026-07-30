import Header from "@/components/Header";
import WeatherDashboard from "@/components/WeatherDashboard";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1F17] p-8">
      <Header />

      <WeatherDashboard />
    </main>
  );
}