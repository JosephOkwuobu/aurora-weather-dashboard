import "./globals.css";
import "leaflet/dist/leaflet.css";

import type { Metadata } from "next";

import Providers from "@/components/providers/ThemeProvider";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Aurora Weather",
    template: "%s | Aurora Weather",
  },
  description:
    "Premium weather dashboard built with Next.js, Open-Meteo and Leaflet.",
  keywords: [
    "Weather",
    "Forecast",
    "Next.js",
    "Open Meteo",
    "Aurora",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body
        className="
          min-h-screen
          bg-gray-100
          text-gray-900
          transition-colors
          duration-500
          dark:bg-[#081712]
          dark:text-white
        "
      >
        <Providers>

          {/* Animated Background */}
          <AnimatedBackground />

          {/* Main App */}
          <div className="relative z-10 flex min-h-screen flex-col">

            <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 md:px-8">
              {children}
            </main>

            {/* Footer */}
            <Footer />

          </div>

        </Providers>
      </body>
    </html>
  );
}