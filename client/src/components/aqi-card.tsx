// src/components/aqi-card.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAqiCategory } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface AqiCardProps {
  aqi: number;
  dominantPollutant: string;
  lastUpdated: Date;
  className?: string;
}

export default function AqiCard({
  aqi,
  dominantPollutant,
  lastUpdated,
  className,
}: AqiCardProps) {
  const cat = getAqiCategory(aqi);

  const formatLastUpdated = (date: Date) => {
    const now = new Date();
    const dMs = now.getTime() - date.getTime();
    const mins = Math.floor(dMs / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card className={cn(cat.colorBg, className)}>
      <CardContent className="p-6 space-y-4">
        {/* AQI + Category */}
        <div className="flex items-center justify-between">
          <div>
            <h2
              className={cn("text-4xl font-bold", cat.colorText)}
              data-testid="aqi-value"
            >
              {aqi}
            </h2>
            <p
              className={cn("opacity-90 text-lg", cat.colorText)}
              data-testid="aqi-category"
            >
              {cat.label}
            </p>
          </div>
          <div className="text-right">
            <p className={cn("opacity-80 text-sm", cat.colorText)}>
              Dominant Pollutant
            </p>
            <p
              className={cn("font-semibold capitalize", cat.colorText)}
              data-testid="dominant-pollutant"
            >
              {dominantPollutant}
            </p>
          </div>
        </div>

        {/* Advisory */}
        <div className="flex items-start space-x-2">
          <span className="text-2xl">{cat.icon}</span>
          <p
            className={cn("text-sm font-medium leading-snug", cat.colorText)}
            data-testid="aqi-advisory"
          >
            {cat.advisoryMessage}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-sm">
          <span
            className={cn("opacity-80", cat.colorText)}
            data-testid="last-updated"
          >
            Last updated: {formatLastUpdated(lastUpdated)}
          </span>
          <Badge
            variant="secondary"
            className={cn(
              "bg-white/30 dark:bg-black/30",
              cat.colorText === "text-white" ? "text-black" : cat.colorText,
              "px-2 py-1 text-xs font-medium rounded"
            )}
          >
            Real-time
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
