import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAqiCategory } from "@/lib/constants";
import type { AqiData } from "@shared/schema";

interface ForecastChartProps {
  data: AqiData[];
  title?: string;
  height?: number;
}

export default function ForecastChart({ data, title = "72-Hour Forecast", height = 192 }: ForecastChartProps) {
  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-gray-500 dark:text-gray-400 py-8">
            No forecast data available
          </div>
        </CardContent>
      </Card>
    );
  }

  // Take a sample of data points for display (7 points for weekly view)
  const displayData = data.slice(0, 7);
  const maxAqi = Math.max(...displayData.map(d => d.aqi));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold" data-testid="chart-title">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div 
            className="flex items-end justify-between space-x-1"
            style={{ height: `${height}px` }}
          >
            {displayData.map((point, index) => {
              const category = getAqiCategory(point.aqi);
              const heightPercent = (point.aqi / maxAqi) * 100;
              
              return (
                <div 
                  key={index}
                  className="flex-1 flex flex-col items-center"
                  data-testid={`chart-bar-${index}`}
                >
                  <div 
                    className={`w-full bg-gradient-to-t from-${category.color}/60 to-${category.color} rounded-t flex items-start justify-center text-white text-xs font-medium pt-2`}
                    style={{ height: `${heightPercent}%`, minHeight: '20px' }}
                  >
                    {point.aqi}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
            {displayData.map((point, index) => {
              const time = new Date(point.timestamp);
              const label = index === 0 ? 'Now' : 
                           index === 1 ? '12h' :
                           index === 2 ? '24h' :
                           index === 3 ? '36h' :
                           index === 4 ? '48h' :
                           index === 5 ? '60h' : '72h';
              
              return (
                <span key={index} data-testid={`chart-label-${index}`}>
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
