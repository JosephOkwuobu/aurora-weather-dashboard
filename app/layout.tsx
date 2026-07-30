import "./globals.css";
import "leaflet/dist/leaflet.css";
import AnimatedBackground from "@/components/ui/AnimatedBackground";


export const metadata = {
  title: "Aurora Weather",
  description: "Premium Weather Dashboard",
};

export default function RootLayout({
  children,
}:{
  children:React.ReactNode;
}){

  return(
    <html lang="en">
      <body>
<AnimatedBackground />
        {children}

      </body>
    </html>
  )
}