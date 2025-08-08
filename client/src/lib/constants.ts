// src/lib/constants.ts

export interface AqiCategory {
  label: string;
  colorBg: string;           // full Tailwind class
  colorText: string;         // full Tailwind class
  icon: string;              // emoji/icon
  advisoryMessage: string;   // advisory text
  recommendations: string[]; // list of strings
  range: string;             // AQI range key if you need it
}

export function getAqiCategory(aqi: number): AqiCategory {
  if (aqi <= 50) {
    return {
      label: "Good",
      colorBg: "bg-green-500",
      colorText: "text-white",
      icon: "🌿",
      advisoryMessage: "Air quality is considered satisfactory.",
      recommendations: ["No precautions necessary."],
      range: "0-50",
    };
  }
  if (aqi <= 100) {
    return {
      label: "Moderate",
      colorBg: "bg-yellow-400",
      colorText: "text-black",
      icon: "🌤️",
      advisoryMessage:
        "Acceptable air quality. Some pollutants may affect sensitive individuals.",
      recommendations: [
        "Sensitive individuals should limit prolonged exertion.",
      ],
      range: "51-100",
    };
  }
  if (aqi <= 150) {
    return {
      label: "Unhealthy for Sensitive Groups",
      colorBg: "bg-orange-500",
      colorText: "text-white",
      icon: "😷",
      advisoryMessage:
        "Sensitive groups should reduce prolonged outdoor exertion.",
      recommendations: ["Wear a mask outdoors if you are sensitive."],
      range: "101-150",
    };
  }
  if (aqi <= 200) {
    return {
      label: "Unhealthy",
      colorBg: "bg-red-500",
      colorText: "text-white",
      icon: "🚫",
      advisoryMessage:
        "Everyone may begin to experience health effects. Sensitive groups more so.",
      recommendations: [
        "Avoid prolonged outdoor exertion.",
        "Consider wearing a mask.",
      ],
      range: "151-200",
    };
  }
  if (aqi <= 300) {
    return {
      label: "Very Unhealthy",
      colorBg: "bg-purple-600",
      colorText: "text-white",
      icon: "☠️",
      advisoryMessage: "Health warnings of emergency conditions.",
      recommendations: ["Avoid all outdoor exertion.", "Use an air purifier."],
      range: "201-300",
    };
  }
  // 301+
  return {
    label: "Hazardous",
    colorBg: "bg-rose-900",
    colorText: "text-white",
    icon: "💀",
    advisoryMessage: "Everyone should avoid all outdoor activity.",
    recommendations: [
      "Stay indoors.",
      "Keep windows closed.",
      "Wear N95 mask if you must go out.",
    ],
    range: "301+",
  };
}

export const POLLUTANT_UNITS: Record<string, string> = {
  pm2_5: "μg/m³",
  pm10: "μg/m³",
  no2: "μg/m³",
  o3: "μg/m³",
  co: "μg/m³",
  so2: "μg/m³",
  nh3: "μg/m³",
  no: "μg/m³",
};

// Range helper for legacy advisory routes (if still used):
export const getAqiRangeForAdvisory = (aqi: number): string => {
  if (aqi <= 50) return "0-50";
  if (aqi <= 100) return "51-100";
  if (aqi <= 200) return "101-200";
  if (aqi <= 300) return "201-300";
  if (aqi <= 400) return "301-400";
  return "401+";
};

// Any other constants your code imports (e.g., hazard icons)
export const HAZARD_ICONS = {
  fire: "🔥",
  industry: "🏭",
  flood: "🌊",
  crop_burn: "🌾",
};
