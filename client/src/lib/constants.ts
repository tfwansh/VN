export const AQI_CATEGORIES = {
  GOOD: { min: 0, max: 50, label: "Good", color: "aqi-good" },
  MODERATE: { min: 51, max: 100, label: "Moderate", color: "aqi-moderate" },
  UNHEALTHY_SENSITIVE: { min: 101, max: 200, label: "Unhealthy for Sensitive Groups", color: "aqi-unhealthy-sensitive" },
  UNHEALTHY: { min: 201, max: 300, label: "Unhealthy", color: "aqi-unhealthy" },
  VERY_UNHEALTHY: { min: 301, max: 400, label: "Very Unhealthy", color: "aqi-very-unhealthy" },
  HAZARDOUS: { min: 401, max: 999, label: "Hazardous", color: "aqi-hazardous" },
};

export const getAqiCategory = (aqi: number) => {
  if (aqi <= 50) return AQI_CATEGORIES.GOOD;
  if (aqi <= 100) return AQI_CATEGORIES.MODERATE;
  if (aqi <= 200) return AQI_CATEGORIES.UNHEALTHY_SENSITIVE;
  if (aqi <= 300) return AQI_CATEGORIES.UNHEALTHY;
  if (aqi <= 400) return AQI_CATEGORIES.VERY_UNHEALTHY;
  return AQI_CATEGORIES.HAZARDOUS;
};

export const getAqiRangeForAdvisory = (aqi: number): string => {
  if (aqi <= 50) return "0-50";
  if (aqi <= 100) return "51-100";
  if (aqi <= 200) return "101-200";
  if (aqi <= 300) return "201-300";
  if (aqi <= 400) return "301-400";
  return "401+";
};

export const HAZARD_ICONS = {
  fire: "🔥",
  industry: "🏭", 
  flood: "🌊",
  crop_burn: "🌾",
};

export const POLLUTANT_UNITS = {
  pm25: "μg/m³",
  pm10: "μg/m³",
  no2: "μg/m³",
  o3: "μg/m³",
  co: "mg/m³",
  so2: "μg/m³",
};
