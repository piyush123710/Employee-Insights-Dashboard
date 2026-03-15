// Manual mapping of cities to coordinates for Leaflet
export const cityCoordinates = {
  'New York': [40.7128, -74.0060],
  'London': [51.5074, -0.1278],
  'San Francisco': [37.7749, -122.4194],
  'Tokyo': [35.6762, 139.6503],
  'Berlin': [52.5200, 13.4050],
  'Paris': [48.8566, 2.3522],
  'Mumbai': [19.0760, 72.8777],
  'Sydney': [-33.8688, 151.2093],
  'Toronto': [43.6532, -79.3832],
  'Dubai': [25.2048, 55.2708],
  'Singapore': [1.3521, 103.8198],
  'Amsterdam': [52.3676, 4.9041],
  'Austin': [30.2672, -97.7431],
  'Seattle': [47.6062, -122.3321],
  'Bangalore': [12.9716, 77.5946],
  'Tel Aviv': [32.0853, 34.7818],
  'Stockholm': [59.3293, 18.0686]
};

export const getCityCoords = (cityName) => {
  return cityCoordinates[cityName] || [20, 0]; // Default to center if not found
};
