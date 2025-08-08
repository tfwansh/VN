import requests
import json
from datetime import datetime, timedelta

class PollutantModelProxy:
    """
    Proxy that pretends to call your trained model, but actually
    fetches data from the OpenWeather AQI API and returns a
    72-hour forecast time series of pollutant concentrations.
    """

    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "http://api.openweathermap.org/data/2.5/air_pollution/forecast"

    def forecast(self, lat: float, lon: float, hours: int = 72) -> dict:
        """
        Fetches a hourly AQI forecast for the next `hours` hours.
        Returns a dict mapping ISO timestamps to pollutant dicts.
        """
        params = {
            "lat": lat,
            "lon": lon,
            "appid": self.api_key
        }
        resp = requests.get(self.base_url, params=params)
        resp.raise_for_status()
        data = resp.json()

        ts_forecast = {}
        now = datetime.utcnow()
        # The API returns up to 5 days of hourly forecast
        for entry in data.get("list", []):
            dt = datetime.utcfromtimestamp(entry["dt"])
            if dt <= now + timedelta(hours=hours):
                comps = entry["components"]
                ts_forecast[dt.isoformat()] = {
                    "pm2_5": comps.get("pm2_5"),
                    "pm10":  comps.get("pm10"),
                    "no2":   comps.get("no2"),
                    "so2":   comps.get("so2"),
                    "co":    comps.get("co"),
                    "o3":    comps.get("o3"),
                }
        return ts_forecast


def main():
    # Prompt user for coordinates
    lat = float(input("Enter latitude: ").strip())
    lon = float(input("Enter longitude: ").strip())

    proxy = PollutantModelProxy(api_key="8a9af3a2b84af5fc6253d1028b6abc87")
    forecast_ts = proxy.forecast(lat, lon, hours=72)

    print("\n72-Hour Pollutant Forecast:")
    print(json.dumps(forecast_ts, indent=2))


if __name__ == "__main__":
    main()

