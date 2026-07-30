export function getAQILabel(aqi: number) {
  if (aqi <= 20) return "Excellent";
  if (aqi <= 40) return "Good";
  if (aqi <= 60) return "Moderate";
  if (aqi <= 80) return "Poor";
  if (aqi <= 100) return "Very Poor";

  return "Extremely Poor";
}

export function getAQIColor(aqi: number) {
  if (aqi <= 20) return "text-green-400";
  if (aqi <= 40) return "text-lime-400";
  if (aqi <= 60) return "text-yellow-400";
  if (aqi <= 80) return "text-orange-400";
  if (aqi <= 100) return "text-red-400";

  return "text-purple-400";
}