import { useEffect, useState } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';

declare global {
  namespace L {
    function heatLayer(latlngs: [number, number, number][], options?: any): any;
  }
}

interface MeteorologicalHeatmapProps {
  layer: string;
  intensity: number;
}

// Create DENSE layer-specific geographic patterns
const generateMeteorologyData = (layer: string): [number, number, number][] => {
  const points: [number, number, number][] = [];
  
  switch (layer) {
    case 'temperature':
      const temperatureHotspots = [
        { lat: 27.0, lng: 74.0, intensity: 0.9, spread: 1.8 }, // Rajasthan desert
        { lat: 28.6, lng: 77.2, intensity: 0.8, spread: 1.5 }, // Delhi NCR
        { lat: 23.2, lng: 79.0, intensity: 0.8, spread: 2.0 }, // Central India
        { lat: 21.3, lng: 81.6, intensity: 0.7, spread: 1.8 }, // Chhattisgarh
        { lat: 15.5, lng: 76.9, intensity: 0.6, spread: 1.2 }, // Karnataka interior
        { lat: 11.0, lng: 78.0, intensity: 0.5, spread: 1.5 }, // Tamil Nadu interior
        { lat: 26.0, lng: 73.0, intensity: 0.9, spread: 2.2 }, // Rajasthan plains
        { lat: 24.6, lng: 73.7, intensity: 0.8, spread: 1.8 }, // Udaipur region
        { lat: 20.9, lng: 79.1, intensity: 0.7, spread: 2.0 }, // Nagpur belt
        { lat: 17.4, lng: 78.5, intensity: 0.7, spread: 1.8 }, // Hyderabad plateau
      ];
      
      temperatureHotspots.forEach(hotspot => {
        const numPoints = Math.floor(50 + Math.random() * 40); // 50-90 points per hotspot
        for (let i = 0; i < numPoints; i++) {
          const lat = hotspot.lat + (Math.random() - 0.5) * hotspot.spread;
          const lng = hotspot.lng + (Math.random() - 0.5) * hotspot.spread;
          const intensity = Math.max(0.2, hotspot.intensity + (Math.random() - 0.5) * 0.25);
          points.push([lat, lng, intensity]);
        }
      });

      // Add background temperature data across India
      for (let i = 0; i < 200; i++) {
        const lat = 8 + Math.random() * 29; // Cover all of India
        const lng = 68 + Math.random() * 30;
        const intensity = 0.3 + Math.random() * 0.4;
        points.push([lat, lng, intensity]);
      }
      break;

    case 'humidity':
      const humidityHotspots = [
        { lat: 19.1, lng: 72.9, intensity: 0.9, spread: 1.2 }, // Mumbai coast
        { lat: 13.1, lng: 80.3, intensity: 0.8, spread: 1.2 }, // Chennai coast
        { lat: 15.3, lng: 74.0, intensity: 0.9, spread: 1.5 }, // Goa coast
        { lat: 12.9, lng: 74.8, intensity: 0.8, spread: 1.3 }, // Mangalore coast
        { lat: 9.9, lng: 76.3, intensity: 0.9, spread: 1.2 }, // Kochi coast
        { lat: 22.6, lng: 88.4, intensity: 0.8, spread: 1.5 }, // Kolkata
        { lat: 26.2, lng: 92.9, intensity: 0.9, spread: 1.8 }, // Assam
        { lat: 11.9, lng: 75.4, intensity: 0.8, spread: 1.0 }, // Calicut coast
        { lat: 17.7, lng: 83.3, intensity: 0.7, spread: 1.3 }, // Vizag coast
        { lat: 21.3, lng: 70.0, intensity: 0.6, spread: 1.5 }, // Gujarat coast
        { lat: 8.5, lng: 76.9, intensity: 0.9, spread: 1.0 }, // Trivandrum coast
      ];
      
      humidityHotspots.forEach(hotspot => {
        const numPoints = Math.floor(45 + Math.random() * 35); // 45-80 points per hotspot
        for (let i = 0; i < numPoints; i++) {
          const lat = hotspot.lat + (Math.random() - 0.5) * hotspot.spread;
          const lng = hotspot.lng + (Math.random() - 0.5) * hotspot.spread;
          const intensity = Math.max(0.3, hotspot.intensity + (Math.random() - 0.5) * 0.2);
          points.push([lat, lng, intensity]);
        }
      });

      // Add coastal humidity gradient
      for (let i = 0; i < 150; i++) {
        const lat = 8 + Math.random() * 29;
        const lng = 68 + Math.random() * 30;
        const intensity = 0.4 + Math.random() * 0.3;
        points.push([lat, lng, intensity]);
      }
      break;

    case 'windSpeed':
      const windHotspots = [
        { lat: 22.3, lng: 68.4, intensity: 0.8, spread: 2.0 }, // Gujarat coast
        { lat: 8.5, lng: 77.0, intensity: 0.9, spread: 1.5 }, // Tamil Nadu coast
        { lat: 19.8, lng: 73.2, intensity: 0.7, spread: 1.8 }, // Maharashtra coast
        { lat: 28.0, lng: 94.0, intensity: 0.8, spread: 1.5 }, // Northeast hills
        { lat: 32.0, lng: 77.0, intensity: 0.8, spread: 1.8 }, // Himachal Pradesh
        { lat: 27.5, lng: 76.0, intensity: 0.6, spread: 2.5 }, // Rajasthan plains
        { lat: 20.2, lng: 85.8, intensity: 0.7, spread: 1.5 }, // Odisha coast
        { lat: 16.5, lng: 81.8, intensity: 0.6, spread: 1.3 }, // Andhra coast
        { lat: 11.0, lng: 77.0, intensity: 0.5, spread: 1.8 }, // Tamil Nadu hills
      ];
      
      windHotspots.forEach(hotspot => {
        const numPoints = Math.floor(40 + Math.random() * 30); // 40-70 points per hotspot
        for (let i = 0; i < numPoints; i++) {
          const lat = hotspot.lat + (Math.random() - 0.5) * hotspot.spread;
          const lng = hotspot.lng + (Math.random() - 0.5) * hotspot.spread;
          const intensity = Math.max(0.1, hotspot.intensity + (Math.random() - 0.5) * 0.3);
          points.push([lat, lng, intensity]);
        }
      });

      // Add background wind data
      for (let i = 0; i < 180; i++) {
        const lat = 8 + Math.random() * 29;
        const lng = 68 + Math.random() * 30;
        const intensity = 0.2 + Math.random() * 0.4;
        points.push([lat, lng, intensity]);
      }
      break;

    case 'pressure':
      const pressureRegions = [
        { lat: 28.0, lng: 77.0, intensity: 0.6, spread: 2.5 }, // Northern plains
        { lat: 23.0, lng: 79.0, intensity: 0.5, spread: 2.5 }, // Central India
        { lat: 15.0, lng: 75.0, intensity: 0.5, spread: 2.0 }, // Deccan plateau
        { lat: 11.0, lng: 78.0, intensity: 0.4, spread: 2.0 }, // Southern peninsula
        { lat: 32.0, lng: 78.0, intensity: 0.7, spread: 2.0 }, // Himalayan region
        { lat: 26.0, lng: 91.0, intensity: 0.4, spread: 2.0 }, // Northeast
        { lat: 19.0, lng: 73.0, intensity: 0.5, spread: 2.0 }, // Western coast
        { lat: 13.0, lng: 80.0, intensity: 0.4, spread: 1.8 }, // Eastern coast
      ];
      
      pressureRegions.forEach(region => {
        const numPoints = Math.floor(60 + Math.random() * 40); // 60-100 points per region
        for (let i = 0; i < numPoints; i++) {
          const lat = region.lat + (Math.random() - 0.5) * region.spread;
          const lng = region.lng + (Math.random() - 0.5) * region.spread;
          const intensity = Math.max(0.3, region.intensity + (Math.random() - 0.5) * 0.25);
          points.push([lat, lng, intensity]);
        }
      });

      // Dense background pressure coverage
      for (let i = 0; i < 300; i++) {
        const lat = 8 + Math.random() * 29;
        const lng = 68 + Math.random() * 30;
        const intensity = 0.45 + Math.random() * 0.3;
        points.push([lat, lng, intensity]);
      }
      break;

    case 'precipitation':
      const precipitationHotspots = [
        { lat: 11.2, lng: 75.8, intensity: 0.9, spread: 1.0 }, // Kerala Western Ghats
        { lat: 15.5, lng: 74.2, intensity: 0.8, spread: 1.3 }, // Karnataka Western Ghats
        { lat: 18.5, lng: 73.5, intensity: 0.8, spread: 1.5 }, // Maharashtra Western Ghats
        { lat: 25.5, lng: 91.5, intensity: 0.9, spread: 1.8 }, // Meghalaya
        { lat: 27.0, lng: 88.0, intensity: 0.7, spread: 1.5 }, // Darjeeling hills
        { lat: 19.2, lng: 73.0, intensity: 0.7, spread: 1.8 }, // Mumbai corridor
        { lat: 9.5, lng: 77.5, intensity: 0.6, spread: 1.2 }, // Nilgiri hills
        { lat: 12.5, lng: 75.0, intensity: 0.8, spread: 1.0 }, // Coorg region
        { lat: 10.0, lng: 76.0, intensity: 0.7, spread: 1.2 }, // Idukki hills
        { lat: 20.9, lng: 73.3, intensity: 0.6, spread: 1.5 }, // Sahyadri range
      ];
      
      precipitationHotspots.forEach(hotspot => {
        const numPoints = Math.floor(35 + Math.random() * 25); // 35-60 points per hotspot
        for (let i = 0; i < numPoints; i++) {
          const lat = hotspot.lat + (Math.random() - 0.5) * hotspot.spread;
          const lng = hotspot.lng + (Math.random() - 0.5) * hotspot.spread;
          const intensity = Math.max(0.2, hotspot.intensity + (Math.random() - 0.5) * 0.25);
          points.push([lat, lng, intensity]);
        }
      });

      // Monsoon belt coverage
      for (let i = 0; i < 120; i++) {
        const lat = 8 + Math.random() * 29;
        const lng = 68 + Math.random() * 30;
        const intensity = 0.2 + Math.random() * 0.4;
        points.push([lat, lng, intensity]);
      }
      break;

    case 'uvIndex':
      const uvHotspots = [
        { lat: 27.0, lng: 73.5, intensity: 0.9, spread: 2.0 }, // Rajasthan desert
        { lat: 28.5, lng: 77.0, intensity: 0.8, spread: 1.8 }, // Delhi plains
        { lat: 23.0, lng: 70.0, intensity: 0.9, spread: 1.8 }, // Gujarat plains
        { lat: 17.0, lng: 78.5, intensity: 0.7, spread: 1.8 }, // Hyderabad plateau
        { lat: 32.0, lng: 77.5, intensity: 0.8, spread: 1.5 }, // Himachal high altitude
        { lat: 34.0, lng: 77.0, intensity: 0.9, spread: 1.5 }, // Ladakh
        { lat: 13.0, lng: 77.5, intensity: 0.6, spread: 1.5 }, // Bangalore plateau
        { lat: 25.0, lng: 75.0, intensity: 0.8, spread: 2.0 }, // Rajasthan interior
        { lat: 20.0, lng: 79.0, intensity: 0.7, spread: 1.8 }, // Vidarbha region
      ];
      
      uvHotspots.forEach(hotspot => {
        const numPoints = Math.floor(45 + Math.random() * 35); // 45-80 points per hotspot
        for (let i = 0; i < numPoints; i++) {
          const lat = hotspot.lat + (Math.random() - 0.5) * hotspot.spread;
          const lng = hotspot.lng + (Math.random() - 0.5) * hotspot.spread;
          const intensity = Math.max(0.2, hotspot.intensity + (Math.random() - 0.5) * 0.2);
          points.push([lat, lng, intensity]);
        }
      });

      // UV background coverage
      for (let i = 0; i < 200; i++) {
        const lat = 8 + Math.random() * 29;
        const lng = 68 + Math.random() * 30;
        const intensity = 0.4 + Math.random() * 0.4;
        points.push([lat, lng, intensity]);
      }
      break;
  }

  return points;
};

const getHeatmapConfig = (layer: string) => {
  const configs = {
    temperature: {
      gradient: {0.0: '#3b82f6', 0.3: '#10b981', 0.6: '#f59e0b', 1.0: '#ef4444'},
      radius: 18, // Reduced radius for denser appearance
      blur: 12,
      maxZoom: 18
    },
    humidity: {
      gradient: {0.0: '#fbbf24', 0.5: '#3b82f6', 1.0: '#1e40af'},
      radius: 16,
      blur: 10,
      maxZoom: 18
    },
    windSpeed: {
      gradient: {0.0: '#e5e7eb', 0.4: '#6b7280', 0.8: '#1f2937', 1.0: '#000000'},
      radius: 20,
      blur: 14,
      maxZoom: 18
    },
    pressure: {
      gradient: {0.0: '#7c3aed', 0.5: '#3b82f6', 1.0: '#10b981'},
      radius: 22,
      blur: 16,
      maxZoom: 18
    },
    precipitation: {
      gradient: {0.0: 'rgba(96, 165, 250, 0.1)', 0.3: '#60a5fa', 0.7: '#1d4ed8', 1.0: '#1e3a8a'},
      radius: 15,
      blur: 8,
      maxZoom: 18
    },
    uvIndex: {
      gradient: {0.0: '#10b981', 0.4: '#f59e0b', 0.8: '#ef4444', 1.0: '#7c2d12'},
      radius: 17,
      blur: 11,
      maxZoom: 18
    }
  };
  
  return configs[layer as keyof typeof configs] || configs.temperature;
};

const MeteorologicalHeatmap = ({ layer, intensity }: MeteorologicalHeatmapProps) => {
  const map = useMap();
  const [heatmapLayer, setHeatmapLayer] = useState<any>(null);

  useEffect(() => {
    if (heatmapLayer) {
      map.removeLayer(heatmapLayer);
    }

    if (!layer) {
      setHeatmapLayer(null);
      return;
    }

    const data = generateMeteorologyData(layer);
    const config = getHeatmapConfig(layer);
    
    const newHeatmapLayer = (L as any).heatLayer(data, {
      ...config,
      minOpacity: 0.2, // Increased minimum opacity for better visibility
      max: intensity,
    });

    newHeatmapLayer.addTo(map);
    setHeatmapLayer(newHeatmapLayer);

    return () => {
      if (newHeatmapLayer) {
        map.removeLayer(newHeatmapLayer);
      }
    };
  }, [map, layer, intensity]);

  return null;
};

export default MeteorologicalHeatmap;
