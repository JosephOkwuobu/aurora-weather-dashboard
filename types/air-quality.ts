export interface AirQualityResponse {
  current: {
    european_aqi: number;

    pm2_5: number;

    pm10: number;

    carbon_monoxide: number;

    nitrogen_dioxide: number;

    ozone: number;

    sulphur_dioxide: number;
  };
}