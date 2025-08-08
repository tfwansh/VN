import React from 'react';

const aqiLevels = [
  { range: '0–50', label: 'Good', color: '#22c55e' },
  { range: '51–100', label: 'Moderate', color: '#eab308' },
  { range: '101–150', label: 'Unhealthy for Sensitive Groups', color: '#f97316' },
  { range: '151–200', label: 'Unhealthy', color: '#ef4444' },
  { range: '201–300', label: 'Very Unhealthy', color: '#8b5cf6' },
  { range: '301+', label: 'Hazardous', color: '#7e22ce' },
];

export default function AqiLegend() {
  return (
    <>
      <div className="aqi-legend">
        <h4 className="legend-title">Air Quality Index</h4>
        <div className="legend-items">
          {aqiLevels.map((level, i) => (
            <div key={i} className="legend-item">
              <div 
                className="color-indicator" 
                style={{ backgroundColor: level.color }}
              />
              <span className="legend-text">
                {level.range} – {level.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          .aqi-legend {
            width: 100%;
          }

          .legend-title {
            margin: 0 0 12px 0;
            font-size: 16px;
            font-weight: 600;
            color: #374151;
            text-align: center;
          }

          .legend-items {
            display: grid;
            grid-template-columns: 1fr;
            gap: 8px;
          }

          .legend-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 6px 0;
          }

          .color-indicator {
            width: 20px;
            height: 16px;
            border-radius: 4px;
            flex-shrink: 0;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          }

          .legend-text {
            color: #374151;
            font-size: 14px;
            line-height: 1.4;
          }

          /* Desktop: Two-column layout for space efficiency */
          @media screen and (min-width: 1024px) {
            .legend-items {
              grid-template-columns: 1fr;
              gap: 6px;
            }
            
            .legend-text {
              font-size: 13px;
            }
          }

          /* Tablet: Two-column layout */
          @media screen and (min-width: 768px) and (max-width: 1023px) {
            .legend-items {
              grid-template-columns: 1fr 1fr;
              gap: 8px 16px;
            }
          }

          /* Mobile: Single column, compact */
          @media screen and (max-width: 767px) {
            .legend-title {
              font-size: 15px;
              margin-bottom: 10px;
            }
            
            .legend-items {
              gap: 6px;
            }
            
            .legend-item {
              padding: 4px 0;
            }
            
            .color-indicator {
              width: 18px;
              height: 14px;
            }
            
            .legend-text {
              font-size: 13px;
            }
          }
        `
      }} />
    </>
  );
}
