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

export default function AqiCard({ aqi, dominantPollutant, lastUpdated, className }: AqiCardProps) {
  const category = getAqiCategory(aqi);
  
  const formatLastUpdated = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <Card className={cn(`bg-gradient-to-r from-${category.color} to-${category.color} text-white shadow-lg`, className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold" data-testid="aqi-value">{aqi}</h2>
            <p className="opacity-90" data-testid="aqi-category">{category.label}</p>
          </div>
          <div className="text-right">
            <p className="opacity-80 text-sm">Dominant Pollutant</p>
            <p className="font-semibold" data-testid="dominant-pollutant">{dominantPollutant}</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="opacity-80" data-testid="last-updated">
            Last updated: {formatLastUpdated(lastUpdated)}
          </span>
          <Badge variant="secondary" className="bg-white/20 text-white">
            Real-time
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
