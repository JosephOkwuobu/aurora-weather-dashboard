export function formatTemperature(
  temp: number,
  unit: "celsius" | "fahrenheit"
) {
  if (unit === "fahrenheit") {
    return `${Math.round((temp * 9) / 5 + 32)}°F`;
  }

  return `${Math.round(temp)}°C`;
}

export function formatWind(
  speed: number,
  unit: "kmh" | "mph"
) {
  if (unit === "mph") {
    return `${(speed * 0.621371).toFixed(1)} mph`;
  }

  return `${speed.toFixed(1)} km/h`;
}

export function formatTime(
  time: string,
  mode: "12h" | "24h"
) {
  const date = new Date(time);

  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: mode === "12h",
  });
}