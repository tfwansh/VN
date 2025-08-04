import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Plus, Minus, Flame, Factory, Droplets, Wheat } from "lucide-react";
import { useDistricts, useHazards } from "@/lib/api";
import { getAqiCategory, HAZARD_ICONS } from "@/lib/constants";
import AqiLegend from "./aqi-legend";

interface AirQualityMapProps {
  isAdmin?: boolean;
  onDistrictClick?: (districtId: string) => void;
}

export default function AirQualityMap({ isAdmin = false, onDistrictClick }: AirQualityMapProps) {
  const { data: districts } = useDistricts();
  const { data: hazards } = useHazards();

  const getHazardIcon = (type: string) => {
    switch (type) {
      case "fire":
        return <Flame className="text-red-600" size={12} />;
      case "industry": 
        return <Factory className="text-gray-600" size={12} />;
      case "flood":
        return <Droplets className="text-blue-600" size={12} />;
      case "crop_burn":
        return <Wheat className="text-orange-600" size={12} />;
      default:
        return null;
    }
  };

  // Mock AQI values for districts
  const mockAqiData: { [key: string]: number } = {
    "DL001": 253, // Delhi
    "MH001": 178, // Mumbai  
    "KA001": 95,  // Bangalore
    "UP001": 315, // Kanpur
    "GA001": 42,  // Goa
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">
            {isAdmin ? "Real-time Air Quality Map" : "Air Quality Map"}
          </CardTitle>
          <div className="flex space-x-2">
            {isAdmin && (
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Pollutants</SelectItem>
                  <SelectItem value="pm25">PM2.5</SelectItem>
                  <SelectItem value="pm10">PM10</SelectItem>
                  <SelectItem value="no2">NO₂</SelectItem>
                  <SelectItem value="o3">O₃</SelectItem>
                </SelectContent>
              </Select>
            )}
            <Button size="sm" variant="outline" data-testid="button-refresh-map">
              <RefreshCw size={16} className="mr-1" />
              Refresh
            </Button>
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm">Real-time AQI data across regions</p>
      </CardHeader>
      
      {!isAdmin && (
        <div className="p-4 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-2">
            <Badge variant="default" data-testid="filter-heatmap">Heatmap</Badge>
            <Badge variant="outline" data-testid="filter-stations">Stations</Badge>
            <Badge variant="outline" data-testid="filter-hazards">Hazards</Badge>
            <Badge variant="outline" data-testid="filter-wind">Wind</Badge>
          </div>
        </div>
      )}

      <CardContent className="p-0">
        <div className="relative h-96 bg-gradient-to-br from-green-100 via-yellow-100 to-red-100 dark:from-green-900/20 dark:via-yellow-900/20 dark:to-red-900/20">
          {/* Mock map visualization with district pins */}
          {districts?.map((district) => {
            const aqi = mockAqiData[district.id] || 100;
            const category = getAqiCategory(aqi);
            
            // Mock positioning based on coordinates
            const position = {
              top: `${(90 - district.coordinates.lat) * 1.5}%`,
              left: `${(district.coordinates.lng - 68) * 1.2}%`,
            };

            return (
              <div
                key={district.id}
                className="absolute cursor-pointer transition-transform hover:scale-110"
                style={position}
                onClick={() => onDistrictClick?.(district.id)}
                data-testid={`district-pin-${district.id}`}
              >
                <div className={`${category.color} text-white rounded-full w-12 h-12 flex items-center justify-center text-xs font-bold shadow-lg ${aqi > 200 ? 'animate-pulse' : ''}`}>
                  {aqi}
                </div>
                <div className="text-xs text-center mt-1 font-medium text-gray-900 dark:text-white">
                  {district.name}
                </div>
              </div>
            );
          })}

          {/* Hazard pins */}
          {hazards?.map((hazard) => (
            <div
              key={hazard.id}
              className="absolute"
              style={{
                top: `${(90 - hazard.coordinates.lat) * 1.5}%`,
                left: `${(hazard.coordinates.lng - 68) * 1.2}%`,
              }}
              data-testid={`hazard-pin-${hazard.type}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                hazard.severity === 'critical' ? 'bg-red-600' :
                hazard.severity === 'high' ? 'bg-orange-600' :
                hazard.severity === 'medium' ? 'bg-yellow-600' : 'bg-gray-600'
              } text-white`}>
                {getHazardIcon(hazard.type)}
              </div>
            </div>
          ))}

          {/* Map zoom controls */}
          <div className="absolute top-4 right-4 flex flex-col space-y-1">
            <Button variant="outline" size="sm" className="w-8 h-8 p-0" data-testid="button-zoom-in">
              <Plus size={16} />
            </Button>
            <Button variant="outline" size="sm" className="w-8 h-8 p-0" data-testid="button-zoom-out">
              <Minus size={16} />
            </Button>
          </div>

          {isAdmin && (
            <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-3">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2 text-sm">Map Controls</h4>
              <div className="space-y-2">
                <label className="flex items-center text-sm">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span>Heatmap</span>
                </label>
                <label className="flex items-center text-sm">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span>Stations</span>
                </label>
                <label className="flex items-center text-sm">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span>Hazards</span>
                </label>
                <label className="flex items-center text-sm">
                  <input type="checkbox" className="mr-2" />
                  <span>Wind Flow</span>
                </label>
              </div>
            </div>
          )}
        </div>

        <AqiLegend />
      </CardContent>
    </Card>
  );
}
