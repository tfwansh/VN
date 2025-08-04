import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAlertSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Districts
  app.get("/api/districts", async (req, res) => {
    try {
      const districts = await storage.getDistricts();
      res.json(districts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch districts" });
    }
  });

  app.get("/api/districts/:id", async (req, res) => {
    try {
      const district = await storage.getDistrict(req.params.id);
      if (!district) {
        return res.status(404).json({ error: "District not found" });
      }
      res.json(district);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch district" });
    }
  });

  // Live AQI
  app.get("/api/aqi/live/:districtId", async (req, res) => {
    try {
      const aqiData = await storage.getLiveAqi(req.params.districtId);
      if (!aqiData) {
        return res.status(404).json({ error: "AQI data not found" });
      }
      res.json(aqiData);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch live AQI data" });
    }
  });

  // Forecast
  app.get("/api/aqi/forecast/:districtId", async (req, res) => {
    try {
      const forecast = await storage.getForecast72h(req.params.districtId);
      res.json(forecast);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch forecast data" });
    }
  });

  // History
  app.get("/api/aqi/history/:districtId", async (req, res) => {
    try {
      const history = await storage.getHistory7d(req.params.districtId);
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch historical data" });
    }
  });

  // Weather
  app.get("/api/weather/:districtId", async (req, res) => {
    try {
      const weather = await storage.getWeather(req.params.districtId);
      if (!weather) {
        return res.status(404).json({ error: "Weather data not found" });
      }
      res.json(weather);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Hazards
  app.get("/api/hazards", async (req, res) => {
    try {
      const hazards = await storage.getHazards();
      res.json(hazards);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch hazards" });
    }
  });

  // Advisory
  app.get("/api/advisory/:aqiRange", async (req, res) => {
    try {
      const advisory = await storage.getAdvisory(req.params.aqiRange);
      if (!advisory) {
        return res.status(404).json({ error: "Advisory not found" });
      }
      res.json(advisory);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch advisory" });
    }
  });

  // Alerts
  app.get("/api/alerts", async (req, res) => {
    try {
      const districtId = req.query.districtId as string;
      const alerts = await storage.getAlerts(districtId);
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  app.post("/api/alerts", async (req, res) => {
    try {
      const validatedData = insertAlertSchema.parse(req.body);
      const alert = await storage.createAlert(validatedData);
      res.status(201).json(alert);
    } catch (error) {
      res.status(400).json({ error: "Invalid alert data" });
    }
  });

  // Emergency alert endpoint
  app.post("/api/emergency/:districtId", async (req, res) => {
    try {
      const { districtId } = req.params;
      const { message, type = "critical" } = req.body;
      
      const alert = await storage.createAlert({
        districtId,
        type,
        title: "Emergency Alert",
        message: message || "Emergency air quality alert issued for your area.",
        recipients: Math.floor(Math.random() * 1000000) + 500000, // Mock recipient count
      });
      
      res.json({ success: true, alert });
    } catch (error) {
      res.status(500).json({ error: "Failed to trigger emergency alert" });
    }
  });

  // CSV Export endpoint
  app.post("/api/export", async (req, res) => {
    try {
      const { districtIds, startDate, endDate, dataTypes } = req.body;
      
      // Simulate CSV generation
      let csvContent = "District,Date,AQI,Category,PM2.5,PM10,NO2,O3,CO,SO2\n";
      
      for (const districtId of districtIds || []) {
        const history = await storage.getHistory7d(districtId);
        const district = await storage.getDistrict(districtId);
        
        history.forEach(data => {
          csvContent += `${district?.name},${data.timestamp.toISOString()},${data.aqi},${data.category},${data.pm25},${data.pm10},${data.no2},${data.o3},${data.co},${data.so2}\n`;
        });
      }
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=vayunetra_export.csv');
      res.send(csvContent);
    } catch (error) {
      res.status(500).json({ error: "Failed to export data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
