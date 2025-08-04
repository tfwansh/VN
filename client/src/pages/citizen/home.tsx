import { MapPin, Edit, Thermometer, Wind, Droplets, Gauge } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CitizenLayout from "@/components/citizen-layout";
import AqiCard from "@/components/aqi-card";
import ForecastChart from "@/components/forecast-chart";
import PollutantBreakdown from "@/components/pollutant-breakdown";
import { useLiveAqi, useWeather, useForecast, useAdvisory } from "@/lib/api";
import { getAqiRangeForAdvisory } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";

export default function CitizenHome() {
  const districtId = "DL001"; // Default to Delhi for demo
  
  const { data: liveAqi, isLoading: aqiLoading } = useLiveAqi(districtId);
  const { data: weather, isLoading: weatherLoading } = useWeather(districtId);
  const { data: forecast, isLoading: forecastLoading } = useForecast(districtId);
  const { data: advisory } = useAdvisory(liveAqi ? getAqiRangeForAdvisory(liveAqi.aqi) : "");

  if (aqiLoading) {
    return (
      <CitizenLayout>
        <div className="p-4 space-y-6">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </CitizenLayout>
    );
  }

  return (
    <CitizenLayout>
      <div className="p-4 space-y-6">
        {/* Location Selector */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MapPin className="text-blue-600 dark:text-blue-400" size={20} />
                <div>
                  <h3 className="font-semibold" data-testid="current-location-title">Current Location</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm" data-testid="current-location-name">
                    New Delhi, India
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm" data-testid="button-edit-location">
                <Edit size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Current AQI Card */}
        {liveAqi && (
          <AqiCard
            aqi={liveAqi.aqi}
            dominantPollutant={liveAqi.dominantPollutant}
            lastUpdated={new Date(liveAqi.timestamp)}
            data-testid="current-aqi-card"
          />
        )}

        {/* Health Advisory */}
        {advisory && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="bg-red-100 dark:bg-red-900/20 p-2 rounded-lg">
                  <div className="text-red-600 dark:text-red-400">⚠️</div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2" data-testid="health-advisory-title">
                    Health Advisory
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3" data-testid="health-advisory-message">
                    {advisory.message}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {advisory.recommendations.map((rec, index) => (
                      <Badge key={index} variant="secondary" className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 text-xs">
                        {rec}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats Grid */}
        {weather && !weatherLoading && (
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Thermometer className="text-orange-500" size={16} />
                  <span className="text-gray-600 dark:text-gray-400 text-sm">Temperature</span>
                </div>
                <p className="text-xl font-semibold" data-testid="stat-temperature">
                  {Math.round(Number(weather.temperature))}°C
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Wind className="text-blue-500" size={16} />
                  <span className="text-gray-600 dark:text-gray-400 text-sm">Wind Speed</span>
                </div>
                <p className="text-xl font-semibold" data-testid="stat-wind-speed">
                  {Math.round(Number(weather.windSpeed))} km/h
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Droplets className="text-blue-400" size={16} />
                  <span className="text-gray-600 dark:text-gray-400 text-sm">Humidity</span>
                </div>
                <p className="text-xl font-semibold" data-testid="stat-humidity">
                  {weather.humidity}%
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Gauge className="text-gray-500" size={16} />
                  <span className="text-gray-600 dark:text-gray-400 text-sm">Pressure</span>
                </div>
                <p className="text-xl font-semibold" data-testid="stat-pressure">
                  {Math.round(Number(weather.pressure))} hPa
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Pollutants Breakdown */}
        {liveAqi && (
          <PollutantBreakdown data={liveAqi} />
        )}

        {/* Forecast Chart */}
        {forecast && !forecastLoading && (
          <ForecastChart data={forecast} />
        )}
      </div>
    </CitizenLayout>
  );
}
