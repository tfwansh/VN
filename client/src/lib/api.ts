import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "./queryClient";
import type { District, AqiData, Weather, Hazard, Advisory, Alert } from "@shared/schema";

// Districts
export const useDistricts = () => {
  return useQuery<District[]>({
    queryKey: ["/api/districts"],
  });
};

export const useDistrict = (id: string) => {
  return useQuery<District>({
    queryKey: ["/api/districts", id],
    enabled: !!id,
  });
};

// AQI Data
export const useLiveAqi = (districtId: string) => {
  return useQuery<AqiData>({
    queryKey: ["/api/aqi/live", districtId],
    enabled: !!districtId,
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
  });
};

export const useForecast = (districtId: string) => {
  return useQuery<AqiData[]>({
    queryKey: ["/api/aqi/forecast", districtId],
    enabled: !!districtId,
  });
};

export const useHistory = (districtId: string) => {
  return useQuery<AqiData[]>({
    queryKey: ["/api/aqi/history", districtId],
    enabled: !!districtId,
  });
};

// Weather
export const useWeather = (districtId: string) => {
  return useQuery<Weather>({
    queryKey: ["/api/weather", districtId],
    enabled: !!districtId,
    refetchInterval: 10 * 60 * 1000, // Refresh every 10 minutes
  });
};

// Hazards
export const useHazards = () => {
  return useQuery<Hazard[]>({
    queryKey: ["/api/hazards"],
    refetchInterval: 2 * 60 * 1000, // Refresh every 2 minutes
  });
};

// Advisory
export const useAdvisory = (aqiRange: string) => {
  return useQuery<Advisory>({
    queryKey: ["/api/advisory", aqiRange],
    enabled: !!aqiRange,
  });
};

// Alerts
export const useAlerts = (districtId?: string) => {
  return useQuery<Alert[]>({
    queryKey: districtId ? ["/api/alerts", { districtId }] : ["/api/alerts"],
  });
};

export const useCreateAlert = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (alertData: { districtId: string; type: string; title: string; message: string }) => {
      const response = await apiRequest("POST", "/api/alerts", alertData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alerts"] });
    },
  });
};

export const useTriggerEmergency = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ districtId, message }: { districtId: string; message?: string }) => {
      const response = await apiRequest("POST", `/api/emergency/${districtId}`, { message });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alerts"] });
    },
  });
};

export const useExportData = () => {
  return useMutation({
    mutationFn: async (exportData: { 
      districtIds: string[]; 
      startDate?: string; 
      endDate?: string; 
      dataTypes?: string[] 
    }) => {
      const response = await apiRequest("POST", "/api/export", exportData);
      return response.blob();
    },
  });
};
