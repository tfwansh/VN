// src/lib/api.ts

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "./queryClient";
import type {
  District,
  AqiData,
  Weather,
  Hazard,
  Advisory,
  Alert,
} from "@shared/schema";
import { getLiveAqi, getWeather as fetchWeather } from "./airService";

export type LatLon = { lat: number; lon: number };

/**
 * A single forecast point for each pollutant at a timestamp.
 */
export interface ForecastPoint {
  timestamp: string; // ISO string, e.g. "2025-08-08T00:00:00"
  pm2_5: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  o3: number;
}

/* ------------------------------------------------------------------ */
/* 1. District catalogue                                              */
/* ------------------------------------------------------------------ */
export const useDistricts = () =>
  useQuery<District[]>({ queryKey: ["/api/districts"] });

export const useDistrict = (id: string) =>
  useQuery<District>({
    queryKey: ["/api/districts", id],
    enabled: !!id,
  });

/* ------------------------------------------------------------------ */
/* 2. LAT/LON–based hooks (OpenWeather)                                */
/* ------------------------------------------------------------------ */
export const useLiveAqi = (latLon: LatLon) =>
  useQuery<AqiData>({
    queryKey: ["/aqi/live", latLon],
    enabled: !!latLon,
    refetchInterval: 5 * 60_000,
    queryFn: () => getLiveAqi(latLon.lat, latLon.lon),
  });

export const useWeather = (latLon: LatLon) =>
  useQuery<Weather>({
    queryKey: ["/weather", latLon],
    enabled: !!latLon,
    refetchInterval: 10 * 60_000,
    queryFn: () => fetchWeather(latLon.lat, latLon.lon),
  });

/**
 * Fetches a 5-day hourly AQI forecast and returns the next 72 hours.
 */
async function fetchForecastPoints(lat: number, lon: number): Promise<ForecastPoint[]> {
  const API_KEY = "8a9af3a2b84af5fc6253d1028b6abc87";
  const url = `https://api.openweathermap.org/data/2.5/air_pollution/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch AQI forecast");
  const json = await res.json();
  const list = Array.isArray(json.list) ? json.list : [];

  return list
    .map((entry: any) => ({
      timestamp: new Date(entry.dt * 1000).toISOString(),
      pm2_5: entry.components.pm2_5,
      pm10:  entry.components.pm10,
      no2:   entry.components.no2,
      so2:   entry.components.so2,
      co:    entry.components.co,
      o3:    entry.components.o3,
    }))
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .slice(0, 72);
}

export const useForecast = (latLon: LatLon) =>
  useQuery<ForecastPoint[]>({
    queryKey: ["/forecast", latLon],
    enabled: !!latLon,
    refetchInterval: 10 * 60_000,
    queryFn: () => fetchForecastPoints(latLon.lat, latLon.lon),
  });

/* ------------------------------------------------------------------ */
/* 3. DISTRICT-ID hooks (legacy/admin)                                 */
/* ------------------------------------------------------------------ */
export const legacy = {
  useLiveAqi: (districtId: string) =>
    useQuery<AqiData>({
      queryKey: ["/api/aqi/live", districtId],
      enabled: !!districtId,
      refetchInterval: 5 * 60_000,
    }),

  useForecast: (districtId: string) =>
    useQuery<AqiData[]>({
      queryKey: ["/api/aqi/forecast", districtId],
      enabled: !!districtId,
    }),

  useHistory: (districtId: string) =>
    useQuery<AqiData[]>({
      queryKey: ["/api/aqi/history", districtId],
      enabled: !!districtId,
    }),

  useWeather: (districtId: string) =>
    useQuery<Weather>({
      queryKey: ["/api/weather", districtId],
      enabled: !!districtId,
      refetchInterval: 10 * 60_000,
    }),
};

/* ------------------------------------------------------------------ */
/* 4. Misc. data (hazards, advisory, alerts)                          */
/* ------------------------------------------------------------------ */
export const useHazards = () =>
  useQuery<Hazard[]>({
    queryKey: ["/api/hazards"],
    refetchInterval: 2 * 60_000,
  });

export const useAdvisory = (aqiRange: string) =>
  useQuery<Advisory>({
    queryKey: ["/api/advisory", aqiRange],
    enabled: !!aqiRange,
  });

export const useAlerts = (districtId?: string) =>
  useQuery<Alert[]>({
    queryKey: districtId ? ["/api/alerts", { districtId }] : ["/api/alerts"],
  });

/* ------------------------------------------------------------------ */
/* 5. Mutations                                                       */
/* ------------------------------------------------------------------ */
export const useCreateAlert = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (alertData: {
      districtId: string;
      type: string;
      title: string;
      message: string;
    }) => apiRequest("POST", "/api/alerts", alertData).then((r) => r.json()),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["/api/alerts"] }),
  });
};

export const useTriggerEmergency = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      districtId,
      message,
    }: {
      districtId: string;
      message?: string;
    }) =>
      apiRequest("POST", `/api/emergency/${districtId}`, { message }).then((r) =>
        r.json()
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["/api/alerts"] }),
  });
};

export const useExportData = () =>
  useMutation({
    mutationFn: async (exportData: {
      districtIds: string[];
      startDate?: string;
      endDate?: string;
      dataTypes?: string[];
    }) => apiRequest("POST", "/api/export", exportData).then((r) =>
      r.blob()
    ),
  });
