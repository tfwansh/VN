// src/components/PollutantForecastChart.tsx

import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export interface ForecastPoint {
  timestamp: string; // ISO string, e.g. "2025-08-08T00:00:00"
  pm2_5: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  o3: number;
}

interface Props {
  data: ForecastPoint[];
  height?: number;
}

const COLORS: Record<keyof ForecastPoint, string> = {
  timestamp: "#000000", // not used
  pm2_5: "#8884d8",
  pm10: "#82ca9d",
  no2: "#ff7300",
  so2: "#413ea0",
  co: "#ff0000",
  o3: "#00aaff",
};

export default function PollutantForecastChart({
  data,
  height = 300,
}: Props) {
  if (!data || data.length === 0) {
    return <div className="text-center p-4 text-gray-500">No forecast data</div>;
  }

  // Sort by timestamp ascending
  const chartData = [...data].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  // Format X-axis labels as "HH:mm"
  const formatX = (iso: string) => {
    const d = new Date(iso);
    return `${d.getHours().toString().padStart(2, "0")}:${d
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart
        data={chartData}
        margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="timestamp"
          tickFormatter={formatX}
          interval={Math.floor(chartData.length / 6)} // show ~6 ticks
        />
        <YAxis />
        <Tooltip labelFormatter={(iso) => new Date(iso).toLocaleString()} />
        <Legend verticalAlign="top" height={36} />
        {(["pm2_5", "pm10", "no2", "so2", "co", "o3"] as const).map(
          (pollutant) => (
            <Line
              key={pollutant}
              type="monotone"
              dataKey={pollutant}
              name={pollutant.replace("_", ".")}
              stroke={COLORS[pollutant]}
              dot={false}
              strokeWidth={2}
            />
          )
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}
