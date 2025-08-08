import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CitizenLayout from "@/components/citizen-layout";
import { useForecast, useWeather } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import PollutantForecastChart, { ForecastPoint } from "@/components/PollutantForecastChart";
import { useLocation } from "@/contexts/LocationContext";
import { CloudRain, Sun, Wind, Droplets } from "lucide-react";

export default function CitizenForecast() {
  const { selectedLocation } = useLocation();

  // Use selected location for API calls
  const latLon = selectedLocation 
    ? { lat: selectedLocation.lat, lon: selectedLocation.lng }
    : { lat: 28.6, lon: 77.2 }; // fallback

  const { data: forecast, isLoading: forecastLoading } = useForecast(latLon);
  const { data: weather, isLoading: weatherLoading } = useWeather(latLon);

  if (forecastLoading) {
    return (
      <CitizenLayout>
        <div className="p-4 space-y-6">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </CitizenLayout>
    );
  }

  return (
    <CitizenLayout>
      <div className="p-4 space-y-6">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            📊 Air Quality Forecast
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            72-hour pollutant predictions for your location
          </p>
        </div>

        {/* Current Weather Summary */}
        {weather && !weatherLoading && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Sun className="h-5 w-5 mr-2 text-yellow-500" />
                Current Weather
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {Math.round(weather.temperature)}°C
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Temperature</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center justify-center">
                    <Wind className="h-4 w-4 mr-1" />
                    {Math.round(weather.windSpeed)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Wind (km/h)</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center justify-center">
                    <Droplets className="h-4 w-4 mr-1" />
                    {weather.humidity}%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Humidity</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {Math.round(weather.pressure)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Pressure (hPa)</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Forecast Chart */}
        {forecast && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CloudRain className="h-5 w-5 mr-2 text-blue-500" />
                Pollutant Forecast (Next 72 Hours)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <PollutantForecastChart data={forecast as ForecastPoint[]} height={400} />
            </CardContent>
          </Card>
        )}

        {/* Forecast Summary */}
        {forecast && forecast.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>📈 Forecast Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { key: 'pm2_5', name: 'PM2.5', unit: 'μg/m³', color: 'bg-red-100 text-red-800' },
                  { key: 'pm10', name: 'PM10', unit: 'μg/m³', color: 'bg-orange-100 text-orange-800' },
                  { key: 'no2', name: 'NO₂', unit: 'μg/m³', color: 'bg-yellow-100 text-yellow-800' },
                  { key: 'o3', name: 'O₃', unit: 'μg/m³', color: 'bg-green-100 text-green-800' },
                  { key: 'so2', name: 'SO₂', unit: 'μg/m³', color: 'bg-blue-100 text-blue-800' },
                  { key: 'co', name: 'CO', unit: 'mg/m³', color: 'bg-purple-100 text-purple-800' },
                ].map((pollutant) => {
                  const values = forecast.map(f => f[pollutant.key as keyof ForecastPoint] as number);
                  const avg = values.reduce((a, b) => a + b, 0) / values.length;
                  const max = Math.max(...values);
                  const min = Math.min(...values);

                  return (
                    <div key={pollutant.key} className="border rounded-lg p-4">
                      <div className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${pollutant.color} mb-2`}>
                        {pollutant.name}
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Average:</span>
                          <span className="font-medium">{avg.toFixed(1)} {pollutant.unit}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Peak:</span>
                          <span className="font-medium text-red-600">{max.toFixed(1)} {pollutant.unit}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Low:</span>
                          <span className="font-medium text-green-600">{min.toFixed(1)} {pollutant.unit}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Forecast Notes */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <p><strong>📍 Location:</strong> {selectedLocation?.address || 'Default location (New Delhi)'}</p>
              <p><strong>⏱️ Data Source:</strong> OpenWeather Air Pollution API</p>
              <p><strong>🔄 Updates:</strong> Forecast data updates every 10 minutes</p>
              <p><strong>⚠️ Note:</strong> Forecasts are predictions and actual values may vary due to weather changes and local conditions.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </CitizenLayout>
  );
}
