import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { POLLUTANT_UNITS } from "@/lib/constants";
import type { AqiData } from "@shared/schema";

interface PollutantBreakdownProps {
  data: AqiData;
}

const getPollutantColor = (pollutant: string, value: number): string => {
  // Simplified color coding based on typical pollutant ranges
  const thresholds: { [key: string]: number[] } = {
    pm25: [35, 75, 115, 150], // WHO guidelines adapted
    pm10: [50, 100, 150, 200],
    no2: [40, 80, 120, 160],
    o3: [60, 120, 180, 240],
    co: [10, 20, 30, 40],
    so2: [20, 40, 60, 80],
  };
  
  const limits = thresholds[pollutant] || [50, 100, 150, 200];
  
  if (value <= limits[0]) return  "bg-green-500";
  if (value <= limits[1]) return "bg-yellow-500"; 
  if (value <= limits[2]) return "bg-orange-500";
  if (value <= limits[3]) return "bg-red-500";
  return "bg-purple-500";
};

const getPollutantPercentage = (pollutant: string, value: number): number => {
  // Calculate percentage based on typical maximum values for display
  const maxValues: { [key: string]: number } = {
    pm25: 200,
    pm10: 250,
    no2: 200,
    o3: 300,
    co: 50,
    so2: 100,
  };
  
  const max = maxValues[pollutant] || 200;
  return Math.min((value / max) * 100, 100);
};

export default function PollutantBreakdown({ data }: PollutantBreakdownProps) {
  const pollutants = [
  { key: 'pm2_5', name: 'PM2.5 (µg/m³)', value: Number(data.components.pm2_5) ?? 0 },
  { key: 'pm10', name: 'PM10', value: Number(data.components.pm10) ?? 0 },
  { key: 'no2', name: 'NO₂', value: Number(data.components.no2) ?? 0 },
  { key: 'o3', name: 'O₃', value: Number(data.components.o3) ?? 0 },
  { key: 'co', name: 'CO', value: Number(data.components.co) ?? 0 },
  { key: 'so2', name: 'SO₂', value: Number(data.components.so2) ?? 0 },
];


  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold" data-testid="pollutant-breakdown-title">
          Pollutant Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pollutants.map((pollutant) => {
            const percentage = getPollutantPercentage(pollutant.key, pollutant.value);
            const colorClass = getPollutantColor(pollutant.key, pollutant.value);
            
            return (
              <div key={pollutant.key} className="space-y-2" data-testid={`pollutant-${pollutant.key}`}>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                    {pollutant.name}
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {pollutant.value.toFixed(1)} {POLLUTANT_UNITS[pollutant.key as keyof typeof POLLUTANT_UNITS]}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${colorClass}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
