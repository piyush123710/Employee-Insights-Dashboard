import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getCityCoords } from '../../utils/cityCoordinates';

const CityMap = ({ data, selectedCity, onSelectCity }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef({});

  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false,
        zoomSnap: 0.5
      }).setView([20, 0], 2);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
      }).addTo(mapInstance.current);
    }

    // Process data to count employees per city
    const cityCounts = {};
    data.forEach(emp => {
      const city = emp.city;
      if (city) {
        cityCounts[city] = (cityCounts[city] || 0) + 1;
      }
    });

    // Clear existing markers from map
    Object.values(markersRef.current).forEach(m => mapInstance.current.removeLayer(m));
    markersRef.current = {};

    // Add markers
    Object.entries(cityCounts).forEach(([city, count]) => {
      const coords = getCityCoords(city);
      if (coords) {
        const isSelected = selectedCity === city;
        const marker = L.circleMarker(coords, {
          radius: isSelected ? Math.sqrt(count) * 6 + 10 : Math.sqrt(count) * 4 + 4,
          fillColor: isSelected ? '#38bdf8' : '#0ea5e9',
          color: isSelected ? '#fff' : '#0ea5e9',
          weight: isSelected ? 3 : 1,
          opacity: 1,
          fillOpacity: isSelected ? 0.9 : 0.6,
          className: isSelected ? 'animate-pulse' : ''
        })
        .addTo(mapInstance.current)
        .on('click', () => {
          onSelectCity(isSelected ? null : city);
        });
        
        marker.bindTooltip(`
          <div class="bg-slate-950 border border-white/10 p-2 rounded-lg shadow-2xl">
            <p class="text-[10px] font-black text-primary-400 uppercase tracking-widest">${city}</p>
            <p class="text-white text-xs font-bold">${count} Employees</p>
          </div>
        `, { 
          direction: 'top', 
          offset: [0, -10],
          className: 'custom-tooltip',
          permanent: isSelected
        });

        markersRef.current[city] = marker;

        if (isSelected) {
          mapInstance.current.flyTo(coords, 5, {
            duration: 1.5,
            easeLinearity: 0.25
          });
        }
      }
    });
  }, [data, selectedCity, onSelectCity]);

  return (
    <div className="h-full w-full relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">
      <div ref={mapRef} className="h-full w-full z-0" />
      <div className="absolute top-4 left-4 z-10 bg-slate-950/80 backdrop-blur-md border border-slate-800 p-3 rounded-xl shadow-2xl">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Regional Density</h4>
        <p className="text-[10px] text-slate-500">Live distribution based on records</p>
      </div>
    </div>
  );
};

export default CityMap;
