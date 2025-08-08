import { LocationData } from '@/contexts/LocationContext';

const OPENCAGE_API_KEY = "your_opencage_api_key_here"; // Get from opencagedata.com (free)

// Fallback geocoding using OpenStreetMap Nominatim (free, no API key needed)
export async function reverseGeocode(lat: number, lng: number): Promise<LocationData> {
  try {
    // Try OpenStreetMap Nominatim first (free)
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`
    );
    
    if (!response.ok) throw new Error('Geocoding failed');
    
    const data = await response.json();
    const addr = data.address || {};
    
    // Extract Indian address components
    const district = addr.state_district || addr.county || addr.city || addr.town || addr.village || 'Unknown District';
    const state = addr.state || 'Unknown State';
    const country = addr.country || 'India';
    const pincode = addr.postcode;
    
    // Format address
    let address = '';
    if (addr.city || addr.town || addr.village) {
      address = `${addr.city || addr.town || addr.village}, ${district}, ${state}`;
    } else {
      address = `${district}, ${state}`;
    }
    
    return {
      lat,
      lng,
      address,
      district,
      state,
      country,
      pincode
    };
    
  } catch (error) {
    console.error('Geocoding error:', error);
    
    // Fallback with basic location info
    return {
      lat,
      lng,
      address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      district: 'Unknown District',
      state: 'Unknown State',
      country: 'India'
    };
  }
}

// Get user's current location
export function getCurrentLocation(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  });
}
