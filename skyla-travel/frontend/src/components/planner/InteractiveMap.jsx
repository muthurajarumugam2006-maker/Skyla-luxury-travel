import React, { useEffect, useRef } from 'react';
import { Navigation } from 'lucide-react';
import { formatINR } from '../../utils/currency';

export const InteractiveMap = ({
  stops = [],
  activeStopIndex,
  onSelectStop,
  cityName
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const polylineRef = useRef(null);

  useEffect(() => {
    // Check if Leaflet (window.L) is loaded
    const L = window.L;
    if (!L || !mapContainerRef.current) return;

    // Clean up existing map instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Default center from first stop or fallback
    const defaultLat = stops.length > 0 ? stops[0].latitude : 35.6762;
    const defaultLng = stops.length > 0 ? stops[0].longitude : 139.6503;

    // Initialize Leaflet map
    const map = L.map(mapContainerRef.current, {
      center: [defaultLat, defaultLng],
      zoom: 13,
      zoomControl: true,
      attributionControl: false
    });
    mapInstanceRef.current = map;

    // Add CartoDB Dark Matter tiles for luxury aesthetic
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
    }).addTo(map);

    // Plot Stops & Route
    markersRef.current = [];
    const latLngs = [];

    stops.forEach((stop, idx) => {
      latLngs.push([stop.latitude, stop.longitude]);

      const isCurrentActive = activeStopIndex === idx;

      // Custom HTML Marker Icon
      const customIcon = L.divIcon({
        className: 'custom-stop-marker',
        html: `
          <div style="
            background: ${isCurrentActive ? '#D4A64A' : '#101010'};
            color: ${isCurrentActive ? '#050505' : '#D4A64A'};
            border: 2px solid #D4A64A;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 13px;
            box-shadow: 0 0 16px rgba(212, 166, 74, 0.5);
            cursor: pointer;
            transition: transform 0.2s;
          ">
            ${stop.stop_number}
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const admissionText = stop.ticket_price_usd === 0 ? 'Free Entry' : formatINR(stop.ticket_price_usd);

      const marker = L.marker([stop.latitude, stop.longitude], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div style="padding: 4px; font-family: inherit;">
            <div style="color: #D4A64A; font-size: 10px; font-weight: 700; text-transform: uppercase;">Stop ${stop.stop_number}</div>
            <div style="font-weight: 600; font-size: 14px; margin-top: 2px; color: #FFF;">${stop.name}</div>
            <div style="font-size: 11px; color: #9CA3AF; margin-top: 4px;">Time: ${stop.arrival_time} - ${stop.departure_time}</div>
            <div style="font-size: 11px; color: #D4A64A; margin-top: 2px;">Admission: ${admissionText}</div>
          </div>
        `);

      marker.on('click', () => {
        if (onSelectStop) onSelectStop(idx);
      });

      markersRef.current.push(marker);
    });

    // Draw route polyline connecting stops
    if (latLngs.length > 1) {
      const polyline = L.polyline(latLngs, {
        color: '#D4A64A',
        weight: 3.5,
        opacity: 0.85,
        dashArray: '6, 8',
        lineCap: 'round'
      }).addTo(map);
      polylineRef.current = polyline;

      // Fit map view to encompass all stops
      map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [stops, activeStopIndex]);

  // Pan to active stop if selected
  useEffect(() => {
    if (activeStopIndex !== null && stops[activeStopIndex] && mapInstanceRef.current) {
      const stop = stops[activeStopIndex];
      mapInstanceRef.current.panTo([stop.latitude, stop.longitude], { animate: true, duration: 0.8 });
      if (markersRef.current[activeStopIndex]) {
        markersRef.current[activeStopIndex].openPopup();
      }
    }
  }, [activeStopIndex, stops]);

  return (
    <div className="relative w-full h-full min-h-[420px] rounded-2xl overflow-hidden border border-[#D4A64A]/30 shadow-2xl">
      <div ref={mapContainerRef} className="w-full h-full min-h-[420px] z-0" />

      {/* Floating Map Legend */}
      <div className="absolute top-4 left-4 z-[500] bg-[#101010]/90 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs text-[#FDFBF7] flex items-center gap-2 border border-[#D4A64A]/40 shadow-lg">
        <Navigation className="w-3.5 h-3.5 text-[#D4A64A]" />
        <span className="font-mono text-[11px] font-semibold text-[#F5D58A]">{cityName} Connected Route</span>
        <span className="text-[10px] text-zinc-400">({stops.length} Stops Plotted)</span>
      </div>
    </div>
  );
};
