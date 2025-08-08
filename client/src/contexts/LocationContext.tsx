import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface LocationData {
  lat: number;
  lng: number;
  address: string;
  district: string;
  state: string;
  country: string;
  pincode?: string;
}

interface LocationContextType {
  selectedLocation: LocationData | null;
  setSelectedLocation: (location: LocationData) => void;
  isLocationSelected: boolean;
  isSelectingLocation: boolean;
  setIsSelectingLocation: (selecting: boolean) => void;
  clearLocation: () => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

const DEFAULT_LOCATION: LocationData = {
  lat: 28.6,
  lng: 77.2,
  address: "New Delhi, India",
  district: "New Delhi",
  state: "Delhi",
  country: "India"
};

export function LocationProvider({ children }: { children: ReactNode }) {
  const [selectedLocation, setSelectedLocationState] = useState<LocationData | null>(null);
  const [isSelectingLocation, setIsSelectingLocation] = useState(false);

  // Load location from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('vayunetra-location');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSelectedLocationState(parsed);
      } catch {
        setSelectedLocationState(DEFAULT_LOCATION);
      }
    } else {
      setSelectedLocationState(DEFAULT_LOCATION);
    }
  }, []);

  const setSelectedLocation = (location: LocationData) => {
    setSelectedLocationState(location);
    localStorage.setItem('vayunetra-location', JSON.stringify(location));
    setIsSelectingLocation(false);
  };

  const clearLocation = () => {
    setSelectedLocationState(null);
    localStorage.removeItem('vayunetra-location');
  };

  const value: LocationContextType = {
    selectedLocation,
    setSelectedLocation,
    isLocationSelected: selectedLocation !== null,
    isSelectingLocation,
    setIsSelectingLocation,
    clearLocation,
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
