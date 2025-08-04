import { type District, type AqiData, type Weather, type Hazard, type Advisory, type Alert, type InsertDistrict, type InsertAqiData, type InsertWeather, type InsertHazard, type InsertAdvisory, type InsertAlert } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Districts
  getDistricts(): Promise<District[]>;
  getDistrict(id: string): Promise<District | undefined>;
  
  // AQI Data
  getLiveAqi(districtId: string): Promise<AqiData | undefined>;
  getForecast72h(districtId: string): Promise<AqiData[]>;
  getHistory7d(districtId: string): Promise<AqiData[]>;
  
  // Weather
  getWeather(districtId: string): Promise<Weather | undefined>;
  
  // Hazards
  getHazards(): Promise<Hazard[]>;
  
  // Advisories
  getAdvisory(aqiRange: string): Promise<Advisory | undefined>;
  
  // Alerts
  getAlerts(districtId?: string): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
}

export class MemStorage implements IStorage {
  private districts: Map<string, District>;
  private aqiData: Map<string, AqiData[]>;
  private weather: Map<string, Weather>;
  private hazards: Map<string, Hazard>;
  private advisories: Map<string, Advisory>;
  private alerts: Map<string, Alert>;

  constructor() {
    this.districts = new Map();
    this.aqiData = new Map();
    this.weather = new Map();
    this.hazards = new Map();
    this.advisories = new Map();
    this.alerts = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize districts
    const mockDistricts: District[] = [
      {
        id: "DL001",
        name: "New Delhi",
        state: "Delhi",
        coordinates: { lat: 28.6139, lng: 77.2090 },
        createdAt: new Date(),
      },
      {
        id: "MH001", 
        name: "Mumbai",
        state: "Maharashtra",
        coordinates: { lat: 19.0760, lng: 72.8777 },
        createdAt: new Date(),
      },
      {
        id: "KA001",
        name: "Bangalore",
        state: "Karnataka", 
        coordinates: { lat: 12.9716, lng: 77.5946 },
        createdAt: new Date(),
      },
      {
        id: "UP001",
        name: "Kanpur",
        state: "Uttar Pradesh",
        coordinates: { lat: 26.4499, lng: 80.3319 },
        createdAt: new Date(),
      },
      {
        id: "GA001",
        name: "Goa",
        state: "Goa",
        coordinates: { lat: 15.2993, lng: 74.1240 },
        createdAt: new Date(),
      }
    ];

    mockDistricts.forEach(district => {
      this.districts.set(district.id, district);
    });

    // Initialize AQI data for each district
    this.districts.forEach((district, districtId) => {
      const aqiValues = this.generateAqiData(districtId);
      this.aqiData.set(districtId, aqiValues);
    });

    // Initialize weather data
    this.districts.forEach((district, districtId) => {
      const weatherData: Weather = {
        id: randomUUID(),
        districtId,
        temperature: Math.random() * 15 + 20, // 20-35°C
        humidity: Math.floor(Math.random() * 40 + 40), // 40-80%
        windSpeed: Math.random() * 20 + 5, // 5-25 km/h
        windDirection: Math.floor(Math.random() * 360), // 0-359°
        pressure: Math.random() * 50 + 990, // 990-1040 hPa
        timestamp: new Date(),
      };
      this.weather.set(districtId, weatherData);
    });

    // Initialize hazards
    const mockHazards: Hazard[] = [
      {
        id: randomUUID(),
        type: "fire",
        coordinates: { lat: 28.6500, lng: 77.2300 },
        severity: "high",
        description: "Industrial fire detected",
        active: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        type: "industry",
        coordinates: { lat: 19.0800, lng: 72.8900 },
        severity: "medium",
        description: "Industrial emissions",
        active: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        type: "crop_burn",
        coordinates: { lat: 26.4600, lng: 80.3500 },
        severity: "critical",
        description: "Crop burning activity",
        active: true,
        createdAt: new Date(),
      }
    ];

    mockHazards.forEach(hazard => {
      this.hazards.set(hazard.id, hazard);
    });

    // Initialize advisories
    const mockAdvisories: Advisory[] = [
      {
        id: randomUUID(),
        aqiRange: "0-50",
        category: "Good",
        message: "Air quality is satisfactory and poses little or no health risk.",
        recommendations: ["Enjoy outdoor activities", "Open windows for fresh air"],
        icon: "check-circle",
      },
      {
        id: randomUUID(),
        aqiRange: "51-100",
        category: "Moderate",
        message: "Air quality is acceptable for most people, though sensitive individuals may experience minor issues.",
        recommendations: ["Sensitive individuals should limit prolonged outdoor activities"],
        icon: "info-circle",
      },
      {
        id: randomUUID(),
        aqiRange: "101-200",
        category: "Unhealthy for Sensitive Groups",
        message: "Members of sensitive groups may experience health effects.",
        recommendations: ["Limit outdoor activities", "Wear masks when outside"],
        icon: "exclamation-triangle",
      },
      {
        id: randomUUID(),
        aqiRange: "201-300",
        category: "Unhealthy",
        message: "Everyone may begin to experience health effects.",
        recommendations: ["Avoid jogging", "Close windows", "Use air purifier"],
        icon: "exclamation-triangle",
      },
      {
        id: randomUUID(),
        aqiRange: "301-400",
        category: "Very Unhealthy",
        message: "Health warnings of emergency conditions.",
        recommendations: ["Stay indoors", "Avoid all outdoor activities", "Use N95 masks"],
        icon: "exclamation-triangle",
      },
      {
        id: randomUUID(),
        aqiRange: "401+",
        category: "Hazardous",
        message: "Health alert: everyone may experience serious health effects.",
        recommendations: ["Stay indoors at all times", "Seal windows and doors", "Emergency measures required"],
        icon: "exclamation-triangle",
      }
    ];

    mockAdvisories.forEach(advisory => {
      this.advisories.set(advisory.aqiRange, advisory);
    });
  }

  private generateAqiData(districtId: string): AqiData[] {
    const baseAqi = this.getBaseAqi(districtId);
    const data: AqiData[] = [];
    
    // Generate current + 72 hours of forecast + 7 days of history
    for (let i = -168; i <= 72; i++) { // 7 days back to 3 days forward
      const timestamp = new Date();
      timestamp.setHours(timestamp.getHours() + i);
      
      const variation = Math.random() * 60 - 30; // ±30 variation
      const aqi = Math.max(0, Math.floor(baseAqi + variation));
      
      const aqiRecord: AqiData = {
        id: randomUUID(),
        districtId,
        aqi,
        category: this.getAqiCategory(aqi),
        dominantPollutant: "PM2.5",
        pm25: Math.random() * 200 + 20,
        pm10: Math.random() * 150 + 30,
        no2: Math.random() * 80 + 10,
        o3: Math.random() * 120 + 20,
        co: Math.random() * 30 + 5,
        so2: Math.random() * 50 + 5,
        timestamp,
      };
      
      data.push(aqiRecord);
    }
    
    return data.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }

  private getBaseAqi(districtId: string): number {
    const aqiMap: { [key: string]: number } = {
      "DL001": 253, // Delhi - Unhealthy
      "MH001": 178, // Mumbai - Unhealthy for Sensitive
      "KA001": 95,  // Bangalore - Moderate
      "UP001": 315, // Kanpur - Very Unhealthy
      "GA001": 42,  // Goa - Good
    };
    return aqiMap[districtId] || 100;
  }

  private getAqiCategory(aqi: number): string {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 200) return "Unhealthy for Sensitive Groups";
    if (aqi <= 300) return "Unhealthy";
    if (aqi <= 400) return "Very Unhealthy";
    return "Hazardous";
  }

  async getDistricts(): Promise<District[]> {
    return Array.from(this.districts.values());
  }

  async getDistrict(id: string): Promise<District | undefined> {
    return this.districts.get(id);
  }

  async getLiveAqi(districtId: string): Promise<AqiData | undefined> {
    const data = this.aqiData.get(districtId);
    if (!data) return undefined;
    
    // Return the most recent data point (closest to current time)
    const now = new Date();
    return data.find(point => Math.abs(point.timestamp.getTime() - now.getTime()) < 3600000); // Within 1 hour
  }

  async getForecast72h(districtId: string): Promise<AqiData[]> {
    const data = this.aqiData.get(districtId);
    if (!data) return [];
    
    const now = new Date();
    return data.filter(point => point.timestamp.getTime() > now.getTime())
               .slice(0, 72); // Next 72 hours
  }

  async getHistory7d(districtId: string): Promise<AqiData[]> {
    const data = this.aqiData.get(districtId);
    if (!data) return [];
    
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    return data.filter(point => 
      point.timestamp.getTime() >= sevenDaysAgo.getTime() && 
      point.timestamp.getTime() <= now.getTime()
    );
  }

  async getWeather(districtId: string): Promise<Weather | undefined> {
    return this.weather.get(districtId);
  }

  async getHazards(): Promise<Hazard[]> {
    return Array.from(this.hazards.values()).filter(h => h.active);
  }

  async getAdvisory(aqiRange: string): Promise<Advisory | undefined> {
    return this.advisories.get(aqiRange);
  }

  async getAlerts(districtId?: string): Promise<Alert[]> {
    const allAlerts = Array.from(this.alerts.values());
    if (districtId) {
      return allAlerts.filter(alert => alert.districtId === districtId);
    }
    return allAlerts;
  }

  async createAlert(alert: InsertAlert): Promise<Alert> {
    const id = randomUUID();
    const newAlert: Alert = {
      ...alert,
      id,
      sentAt: new Date(),
    };
    this.alerts.set(id, newAlert);
    return newAlert;
  }
}

export const storage = new MemStorage();
