import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const districts = pgTable("districts", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  state: text("state").notNull(),
  coordinates: jsonb("coordinates").$type<{ lat: number; lng: number }>().notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const aqiData = pgTable("aqi_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").references(() => districts.id).notNull(),
  aqi: integer("aqi").notNull(),
  category: text("category").notNull(),
  dominantPollutant: text("dominant_pollutant").notNull(),
  pm25: decimal("pm25", { precision: 8, scale: 2 }),
  pm10: decimal("pm10", { precision: 8, scale: 2 }),
  no2: decimal("no2", { precision: 8, scale: 2 }),
  o3: decimal("o3", { precision: 8, scale: 2 }),
  co: decimal("co", { precision: 8, scale: 2 }),
  so2: decimal("so2", { precision: 8, scale: 2 }),
  timestamp: timestamp("timestamp").default(sql`now()`).notNull(),
});

export const weather = pgTable("weather", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").references(() => districts.id).notNull(),
  temperature: decimal("temperature", { precision: 5, scale: 2 }).notNull(),
  humidity: integer("humidity").notNull(),
  windSpeed: decimal("wind_speed", { precision: 5, scale: 2 }).notNull(),
  windDirection: integer("wind_direction").notNull(),
  pressure: decimal("pressure", { precision: 8, scale: 2 }).notNull(),
  timestamp: timestamp("timestamp").default(sql`now()`).notNull(),
});

export const hazards = pgTable("hazards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // 'fire', 'industry', 'flood', 'crop_burn'
  coordinates: jsonb("coordinates").$type<{ lat: number; lng: number }>().notNull(),
  severity: text("severity").notNull(), // 'low', 'medium', 'high', 'critical'
  description: text("description"),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const advisories = pgTable("advisories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  aqiRange: text("aqi_range").notNull(), // '0-50', '51-100', etc.
  category: text("category").notNull(),
  message: text("message").notNull(),
  recommendations: jsonb("recommendations").$type<string[]>().notNull(),
  icon: text("icon").notNull(),
});

export const alerts = pgTable("alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").references(() => districts.id).notNull(),
  type: text("type").notNull(), // 'critical', 'high', 'medium', 'info'
  title: text("title").notNull(),
  message: text("message").notNull(),
  recipients: integer("recipients"),
  sentAt: timestamp("sent_at").default(sql`now()`),
});

// Insert schemas
export const insertDistrictSchema = createInsertSchema(districts);
export const insertAqiDataSchema = createInsertSchema(aqiData);
export const insertWeatherSchema = createInsertSchema(weather);
export const insertHazardSchema = createInsertSchema(hazards);
export const insertAdvisorySchema = createInsertSchema(advisories);
export const insertAlertSchema = createInsertSchema(alerts);

// Types
export type District = typeof districts.$inferSelect;
export type InsertDistrict = z.infer<typeof insertDistrictSchema>;
export type AqiData = typeof aqiData.$inferSelect;
export type InsertAqiData = z.infer<typeof insertAqiDataSchema>;
export type Weather = typeof weather.$inferSelect;
export type InsertWeather = z.infer<typeof insertWeatherSchema>;
export type Hazard = typeof hazards.$inferSelect;
export type InsertHazard = z.infer<typeof insertHazardSchema>;
export type Advisory = typeof advisories.$inferSelect;
export type InsertAdvisory = z.infer<typeof insertAdvisorySchema>;
export type Alert = typeof alerts.$inferSelect;
export type InsertAlert = z.infer<typeof insertAlertSchema>;

// Additional types for API responses
export type AqiPoint = {
  districtId: string;
  aqi: number;
  category: string;
  dominantPollutant: string;
  timestamp: Date;
  pollutants: {
    pm25: number;
    pm10: number;
    no2: number;
    o3: number;
    co: number;
    so2: number;
  };
};

export type WeatherPoint = {
  districtId: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  timestamp: Date;
};

export type HealthAdvisory = {
  category: string;
  message: string;
  recommendations: string[];
  icon: string;
};
