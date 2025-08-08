// src/lib/airService.ts
import axios from "axios";
import type { AqiData, Weather } from "@shared/schema";

const OPENWEATHER_KEY = "c1c38d27aa93f9b9586fcf09757accd6";

type OWAqiRes = {
  coord: { lon: number; lat: number };
  list: Array<{
    main: { aqi: number };
    components: Record<"co"|"no"|"no2"|"o3"|"so2"|"pm2_5"|"pm10"|"nh3", number>;
    dt: number;
  }>;
};

// 1) Live AQI + components
export async function getLiveAqi(lat: number, lon: number): Promise<AqiData> {
  const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_KEY}`;
  const { data } = await axios.get<OWAqiRes>(url);
  const item = data.list[0];
  return {
    aqi: item.main.aqi,
    components: item.components,
    timestamp: item.dt * 1000,
    // dominantPollutant will be computed in the component
  };
}

// 2) Current weather
export async function getWeather(lat: number, lon: number): Promise<Weather> {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_KEY}`;
  const { data } = await axios.get<any>(url);
  return {
    temperature: data.main.temp,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    windSpeed: data.wind.speed * 3.6, // m/s → km/h
  };
}

// 3) 5-day / 3-hr forecast, aggregated to daily AQI
export async function getForecast(lat: number, lon: number): Promise<AqiData[]> {
  const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_KEY}`;
  const { data } = await axios.get<{ list: Array<any> }>(url);
  // simplify: take one sample per day (first reading)
  const byDay: Record<string, any> = {};
  data.list.forEach((it) => {
    const day = new Date(it.dt * 1000).toISOString().slice(0, 10);
    if (!byDay[day]) byDay[day] = it;
  });
  return Object.values(byDay).map((it) => ({
    aqi: it.main.aqi,
    components: it.components,
    timestamp: it.dt * 1000,
  }));
}
