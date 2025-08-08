import { MapContainer, TileLayer, Marker, Popup, LayersControl } from "react-leaflet";
import { LatLngExpression, DivIcon } from "leaflet";
import "leaflet/dist/leaflet.css";
import AqiLegend from "./aqi-legend";
import MeteorologicalHeatmap from "./meteorological-heatmap";
import { useState } from "react";

const emojiMarker = new DivIcon({
  className: "",
  html: `<div style="font-size: 32px;">🌫️</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const center: LatLngExpression = [20.5937, 78.9629];

const meteorologicalLayers = [
  { id: 'temperature', name: '🌡️ Temperature', unit: '°C', color: 'temperature' },
  { id: 'humidity', name: '💧 Humidity', unit: '%', color: 'humidity' },
  { id: 'windSpeed', name: '💨 Wind Speed', unit: 'km/h', color: 'wind' },
  { id: 'pressure', name: '🌀 Pressure', unit: 'hPa', color: 'pressure' },
  { id: 'precipitation', name: '🌧️ Precipitation', unit: 'mm', color: 'precipitation' },
  { id: 'uvIndex', name: '☀️ UV Index', unit: '', color: 'uv' }
];

export default function AirQualityMap() {
  const [activeHeatmapLayer, setActiveHeatmapLayer] = useState<string | null>('temperature');
  const [heatmapIntensity, setHeatmapIntensity] = useState(0.7);

  return (
    <div className="air-quality-map-wrapper">
      {/* Controls Panel */}
      <div className="controls-panel">
        <h3>🌍 Meteorological Layers</h3>
        <div className="layer-controls">
          <button 
            className={`layer-btn ${activeHeatmapLayer === null ? 'active' : ''}`}
            onClick={() => setActiveHeatmapLayer(null)}
          >
            🗺️ Base Map Only
          </button>
          {meteorologicalLayers.map((layer) => (
            <button
              key={layer.id}
              className={`layer-btn ${activeHeatmapLayer === layer.id ? 'active' : ''}`}
              onClick={() => setActiveHeatmapLayer(layer.id)}
            >
              {layer.name}
            </button>
          ))}
        </div>
        
        {activeHeatmapLayer && (
          <div className="intensity-control">
            <label>Heatmap Intensity: {Math.round(heatmapIntensity * 100)}%</label>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={heatmapIntensity}
              onChange={(e) => setHeatmapIntensity(Number(e.target.value))}
            />
          </div>
        )}
      </div>

      {/* Map Container */}
      <div className="map-container">
        <MapContainer 
          center={center} 
          zoom={5} 
          style={{ height: "100%", width: "100%" }}
        >
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name="OpenStreetMap">
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
            </LayersControl.BaseLayer>
            
            <LayersControl.BaseLayer name="Satellite">
              <TileLayer
                attribution='&copy; Esri'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              />
            </LayersControl.BaseLayer>
            
            <LayersControl.BaseLayer name="Dark Mode">
              <TileLayer
                attribution='&copy; CartoDB'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
            </LayersControl.BaseLayer>
          </LayersControl>
          
          <Marker position={center} icon={emojiMarker}>
            <Popup>🌫️ AQI: 180 (Unhealthy)</Popup>
          </Marker>

          {/* Meteorological Heatmap */}
          {activeHeatmapLayer && (
            <MeteorologicalHeatmap 
              layer={activeHeatmapLayer}
              intensity={heatmapIntensity}
            />
          )}
        </MapContainer>
      </div>

      {/* Legend Outside the Map Frame */}
      <div className="legend-container">
        <AqiLegend />
        
        {activeHeatmapLayer && (
          <div className="heatmap-legend">
            <h4>
              {meteorologicalLayers.find(l => l.id === activeHeatmapLayer)?.name} Heatmap
            </h4>
            <div className="heatmap-scale">
              <div className="scale-bar">
                <div className="gradient-bar" data-layer={activeHeatmapLayer}></div>
              </div>
              <div className="scale-labels">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Use regular CSS instead of styled-jsx */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .air-quality-map-wrapper {
            display: flex;
            flex-direction: column;
            gap: 16px;
            width: 100%;
          }

          .controls-panel {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            padding: 16px;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            border: 1px solid rgba(229, 231, 235, 0.8);
          }

          .controls-panel h3 {
            margin: 0 0 16px 0;
            font-size: 18px;
            font-weight: 600;
            color: #374151;
            text-align: center;
          }

          .layer-controls {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 10px;
            margin-bottom: 20px;
          }

          .layer-btn {
            padding: 12px 16px;
            border: 2px solid #e5e7eb;
            border-radius: 8px;
            background: white;
            color: #374151;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: center;
          }

          .layer-btn:hover {
            border-color: #3b82f6;
            background: #f8fafc;
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
          }

          .layer-btn.active {
            border-color: #3b82f6;
            background: linear-gradient(135deg, #3b82f6, #1d4ed8);
            color: white;
            box-shadow: 0 4px 16px rgba(59, 130, 246, 0.3);
            transform: translateY(-1px);
          }

          .intensity-control {
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 16px;
            background: rgba(249, 250, 251, 0.8);
            border-radius: 8px;
            border: 1px solid #e5e7eb;
          }

          .intensity-control label {
            font-size: 14px;
            font-weight: 600;
            color: #374151;
            text-align: center;
          }

          .intensity-control input[type="range"] {
            width: 100%;
            height: 8px;
            background: linear-gradient(to right, #e5e7eb, #3b82f6);
            border-radius: 4px;
            outline: none;
            cursor: pointer;
            appearance: none;
          }

          .intensity-control input[type="range"]::-webkit-slider-thumb {
            appearance: none;
            width: 20px;
            height: 20px;
            background: #3b82f6;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
          }

          .map-container {
            height: 600px;
            width: 100%;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
            border: 1px solid rgba(229, 231, 235, 0.3);
          }

          .legend-container {
            display: flex;
            flex-direction: column;
            gap: 20px;
            padding: 16px;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            border: 1px solid rgba(229, 231, 235, 0.8);
          }

          .heatmap-legend h4 {
            margin: 0 0 16px 0;
            font-size: 16px;
            font-weight: 600;
            color: #374151;
            text-align: center;
          }

          .heatmap-scale {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .scale-bar {
            height: 20px;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          .gradient-bar {
            height: 100%;
            width: 100%;
          }

          .gradient-bar[data-layer="temperature"] {
            background: linear-gradient(to right, #3b82f6, #10b981, #f59e0b, #ef4444);
          }

          .gradient-bar[data-layer="humidity"] {
            background: linear-gradient(to right, #fbbf24, #3b82f6, #1e40af);
          }

          .gradient-bar[data-layer="windSpeed"] {
            background: linear-gradient(to right, #e5e7eb, #6b7280, #1f2937, #000000);
          }

          .gradient-bar[data-layer="pressure"] {
            background: linear-gradient(to right, #7c3aed, #3b82f6, #10b981);
          }

          .gradient-bar[data-layer="precipitation"] {
            background: linear-gradient(to right, rgba(96, 165, 250, 0.2), #60a5fa, #1d4ed8, #1e3a8a);
          }

          .gradient-bar[data-layer="uvIndex"] {
            background: linear-gradient(to right, #10b981, #f59e0b, #ef4444, #7c2d12);
          }

          .scale-labels {
            display: flex;
            justify-content: space-between;
            font-size: 12px;
            font-weight: 500;
            color: #6b7280;
          }

          /* Responsive Design */
          @media screen and (min-width: 1024px) {
            .air-quality-map-wrapper {
              flex-direction: row;
              align-items: flex-start;
            }

            .map-container {
              flex: 1;
            }

            .legend-container {
              flex-shrink: 0;
              width: 300px;
              margin-left: 16px;
            }
          }

          @media screen and (max-width: 768px) {
            .layer-controls {
              grid-template-columns: 1fr;
            }
            
            .map-container {
              height: 450px;
            }
          }
        `
      }} />
    </div>
  );
}
