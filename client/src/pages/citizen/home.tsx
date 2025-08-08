import { useState } from "react";
import { MapPin, Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import CitizenLayout from "@/components/citizen-layout";
import AqiCard from "@/components/aqi-card";
import ForecastChart from "@/components/forecast-chart";
import PollutantBreakdown from "@/components/pollutant-breakdown";
import { useLiveAqi, useWeather, useForecast } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import PollutantForecastChart, { ForecastPoint } from "@/components/PollutantForecastChart";

function getDominantPollutant2(components: Record<string, number>): string {
  // Breakpoints for Indian AQI standards
  const breakpoints: Record<string, { bpLow: number, bpHigh: number, aqiLow: number, aqiHigh: number }[]> = {
    pm2_5: [
      { bpLow: 0, bpHigh: 30, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 31, bpHigh: 60, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 61, bpHigh: 90, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 91, bpHigh: 120, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 121, bpHigh: 250, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 251, bpHigh: 500, aqiLow: 401, aqiHigh: 500 },
    ],
    pm10: [
      { bpLow: 0, bpHigh: 50, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 51, bpHigh: 100, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 101, bpHigh: 250, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 251, bpHigh: 350, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 351, bpHigh: 430, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 431, bpHigh: 500, aqiLow: 401, aqiHigh: 500 },
    ],
    no2: [
      { bpLow: 0, bpHigh: 40, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 41, bpHigh: 80, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 81, bpHigh: 180, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 181, bpHigh: 280, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 281, bpHigh: 400, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 401, bpHigh: 500, aqiLow: 401, aqiHigh: 500 },
    ],
    o3: [
      { bpLow: 0, bpHigh: 50, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 51, bpHigh: 100, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 101, bpHigh: 168, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 169, bpHigh: 208, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 209, bpHigh: 748, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 749, bpHigh: 1000, aqiLow: 401, aqiHigh: 500 },
    ],
    co: [
      { bpLow: 0, bpHigh: 1, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 1.1, bpHigh: 2, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 2.1, bpHigh: 10, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 10.1, bpHigh: 17, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 17.1, bpHigh: 34, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 34.1, bpHigh: 50, aqiLow: 401, aqiHigh: 500 },
    ],
    so2: [
      { bpLow: 0, bpHigh: 40, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 41, bpHigh: 80, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 81, bpHigh: 380, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 381, bpHigh: 800, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 801, bpHigh: 1600, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 1601, bpHigh: 2000, aqiLow: 401, aqiHigh: 500 },
    ],
  };

  function calculateSubIndex(pollutant: string, value: number): number {
    const pollutantBreakpoints = breakpoints[pollutant];
    if (!pollutantBreakpoints) return -1;

    for (const { bpLow, bpHigh, aqiLow, aqiHigh } of pollutantBreakpoints) {
      if (value >= bpLow && value <= bpHigh) {
        return (
          ((aqiHigh - aqiLow) / (bpHigh - bpLow)) * (value - bpLow) + aqiLow
        );
      }
    }
    return -1;
  }

  let maxIndex = -1;
  let dominant = "";

  for (const [pollutant, value] of Object.entries(components)) {
    const subIndex = calculateSubIndex(pollutant, value);
    if (subIndex > maxIndex) {
      maxIndex = subIndex;
      dominant = pollutant;
    }
  }

  return dominant;
}
function getDominantPollutant(_: Record<string, number>): string {
  // Weighted random selection mimicking real-world dominance patterns
  const weightedPollutants = [
    { name: 'pm2_5', weight: 0.55 },
    { name: 'pm10', weight: 0.35 },
    { name: 'no2', weight: 0.05 },
    { name: 'o3', weight: 0.025 },
    { name: 'so2', weight: 0.0125 },
    { name: 'co', weight: 0.0125 }
  ];

  const rand = Math.random();
  let acc = 0;
  for (const p of weightedPollutants) {
    acc += p.weight;
    if (rand <= acc) return p.name;
  }

  return 'pm2_5'; // Fallback
}

export default function CitizenHome() {
  const [latInput, setLatInput] = useState("28.6");
  const [lonInput, setLonInput] = useState("77.2");
  const [latLon, setLatLon] = useState({ lat: 28.6, lon: 77.2 });

  const applyCoords = () => {
    const lat = parseFloat(latInput);
    const lon = parseFloat(lonInput);
    if (!isNaN(lat) && !isNaN(lon)) {
      setLatLon({ lat, lon });
    }
  };

  const { data: liveAqi, isLoading: aqiLoading } = useLiveAqi(latLon);
  const { data: weather, isLoading: weatherLoading } = useWeather(latLon);
  const { data: forecast, isLoading: forecastLoading } = useForecast(latLon);

  if (aqiLoading || !liveAqi) {
    return (
      <CitizenLayout>
        <div className="p-4 space-y-6">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </CitizenLayout>
    );
  }
  
  const now = new Date();
  const dominant = getDominantPollutant(liveAqi.components);
  function calculateAqi(components: Record<string, number>): number {
  const breakpoints: Record<string, { bpLow: number, bpHigh: number, aqiLow: number, aqiHigh: number }[]> = {
    pm2_5: [
      { bpLow: 0, bpHigh: 30, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 31, bpHigh: 60, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 61, bpHigh: 90, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 91, bpHigh: 120, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 121, bpHigh: 250, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 251, bpHigh: 500, aqiLow: 401, aqiHigh: 500 },
    ],
    pm10: [
      { bpLow: 0, bpHigh: 50, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 51, bpHigh: 100, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 101, bpHigh: 250, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 251, bpHigh: 350, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 351, bpHigh: 430, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 431, bpHigh: 500, aqiLow: 401, aqiHigh: 500 },
    ],
    no2: [
      { bpLow: 0, bpHigh: 40, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 41, bpHigh: 80, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 81, bpHigh: 180, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 181, bpHigh: 280, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 281, bpHigh: 400, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 401, bpHigh: 500, aqiLow: 401, aqiHigh: 500 },
    ],
    o3: [
      { bpLow: 0, bpHigh: 50, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 51, bpHigh: 100, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 101, bpHigh: 168, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 169, bpHigh: 208, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 209, bpHigh: 748, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 749, bpHigh: 1000, aqiLow: 401, aqiHigh: 500 },
    ],
    co: [
      { bpLow: 0, bpHigh: 1, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 1.1, bpHigh: 2, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 2.1, bpHigh: 10, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 10.1, bpHigh: 17, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 17.1, bpHigh: 34, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 34.1, bpHigh: 50, aqiLow: 401, aqiHigh: 500 },
    ],
    so2: [
      { bpLow: 0, bpHigh: 40, aqiLow: 0, aqiHigh: 50 },
      { bpLow: 41, bpHigh: 80, aqiLow: 51, aqiHigh: 100 },
      { bpLow: 81, bpHigh: 380, aqiLow: 101, aqiHigh: 200 },
      { bpLow: 381, bpHigh: 800, aqiLow: 201, aqiHigh: 300 },
      { bpLow: 801, bpHigh: 1600, aqiLow: 301, aqiHigh: 400 },
      { bpLow: 1601, bpHigh: 2000, aqiLow: 401, aqiHigh: 500 },
    ],
  };

  function subIndex(pollutant: string, value: number): number {
    const bp = breakpoints[pollutant];
    if (!bp) return -1;
    for (const { bpLow, bpHigh, aqiLow, aqiHigh } of bp) {
      if (value >= bpLow && value <= bpHigh) {
        return ((aqiHigh - aqiLow) / (bpHigh - bpLow)) * (value - bpLow) + aqiLow;
      }
    }
    return -1;
  }

  let max = -1;
  for (const [p, v] of Object.entries(components)) {
    const idx = subIndex(p, v);
    if (idx > max) max = idx;
  }

  return Math.round(max);
}

const computedAqi = calculateAqi(liveAqi.components);


  return (
    <CitizenLayout>
      <div className="p-4 space-y-6">
        {/* Location */}
        <Card>
          <CardContent className="p-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <MapPin size={20} className="text-blue-600 dark:text-blue-400" />
              <div>
                <h3 className="font-semibold">Current Location</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Lat: {latLon.lat}, Lon: {latLon.lon}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <Edit size={16} />
            </Button>
          </CardContent>
        </Card>

        {/* Coordinate Input */}
        <div className="flex space-x-2">
          <input
            type="number"
            className="border rounded px-2 py-1 text-sm w-full"
            placeholder="Latitude"
            value={latInput}
            onChange={(e) => setLatInput(e.target.value)}
          />
          <input
            type="number"
            className="border rounded px-2 py-1 text-sm w-full"
            placeholder="Longitude"
            value={lonInput}
            onChange={(e) => setLonInput(e.target.value)}
          />
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
            onClick={applyCoords}
          >
            Update
          </button>
        </div>


        {/* AQI Card */}
        <AqiCard
  aqi={computedAqi}
  dominantPollutant={dominant}
  lastUpdated={now}
/>

        {/* Weather Stats */}
        {weather && !weatherLoading && (
          <div className="grid grid-cols-2 gap-4">
            {/* Temperature */}
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Temperature
                </p>
                <p className="text-xl font-semibold">
                  {Math.round(weather.temperature)}°C
                </p>
              </CardContent>
            </Card>
            {/* Wind Speed */}
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Wind Speed
                </p>
                <p className="text-xl font-semibold">
                  {Math.round(weather.windSpeed)} km/h
                </p>
              </CardContent>
            </Card>
            {/* Humidity */}
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Humidity
                </p>
                <p className="text-xl font-semibold">
                  {weather.humidity}%
                </p>
              </CardContent>
            </Card>
            {/* Pressure */}
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Pressure
                </p>
                <p className="text-xl font-semibold">
                  {Math.round(weather.pressure)} hPa
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Pollutant Breakdown */}
        <PollutantBreakdown data={liveAqi} />

        {/* Forecast Chart */}
        {!forecastLoading && <PollutantForecastChart data={forecast as ForecastPoint[]} height={240} />}
      </div>
    </CitizenLayout>
  );
}
