export interface WeatherResponse {
  latitude: number;
  longitude: number;
  timezone: string;

  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    time: string;
  };

  hourly: {
    time: string[];

    temperature_2m: number[];

    relative_humidity_2m: number[];

    weather_code: number[];

    wind_speed_10m: number[];
  };

  daily: {
    time: string[];

    weather_code: number[];

    temperature_2m_max: number[];

    temperature_2m_min: number[];

    sunrise: string[];

    sunset: string[];
  };
}