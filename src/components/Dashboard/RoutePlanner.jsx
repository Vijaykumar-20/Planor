import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Map as MapIcon, Navigation } from 'lucide-react';
import './RoutePlanner.css';

const RoutePlanner = ({ activities = [] }) => {
  const mapRef = useRef(null);
  const googleMap = useRef(null);

  useEffect(() => {
    if (!window.google || !mapRef.current) return;

    // Initialize the map centered on the first activity or a default location
    const center = { lat: 48.8566, lng: 2.3522 }; // Default: Paris
    
    googleMap.current = new window.google.maps.Map(mapRef.current, {
      center: center,
      zoom: 12,
      styles: [
        { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
        {
          featureType: "water",
          elementType: "geometry",
          stylers: [{ color: "#17263c" }],
        },
      ],
      disableDefaultUI: true,
    });

    // Add markers for activities
    activities.forEach((activity, index) => {
      // In a real app, we would geocode the location string
      // For this demo, we'll place markers with slight offsets
      new window.google.maps.Marker({
        position: { lat: center.lat + (index * 0.01), lng: center.lng + (index * 0.01) },
        map: googleMap.current,
        title: activity.title,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: index === 0 ? "#9b4dff" : "#00f2ff",
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: "#ffffff",
        },
      });
    });
  }, [activities]);

  return (
    <div className="route-planner-container glass-panel animate-fade-in">
      <div className="planner-header">
        <div className="title-group">
          <Navigation size={20} className="icon-cyan" />
          <h3>Route <span>Planner</span></h3>
        </div>
        <p>Interactive path for your journey</p>
      </div>

      <div className="map-wrapper">
        <div ref={mapRef} className="google-map-element"></div>
        <div className="map-overlay-info">
          <MapIcon size={16} />
          <span>Live View Active</span>
        </div>
      </div>
    </div>
  );
};

export default RoutePlanner;
