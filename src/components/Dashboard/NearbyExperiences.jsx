import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Coffee, Camera, Utensils } from 'lucide-react';
import './NearbyExperiences.css';

const NearbyExperiences = ({ location = "Paris" }) => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock data for when API is restricted or loading
  const mockPlaces = [
    { name: 'Cafe de Flore', rating: 4.5, type: 'cafe', price: '$$' },
    { name: 'Louvre Museum', rating: 4.8, type: 'culture', price: '$$$' },
    { name: 'Le Marais Walk', rating: 4.6, type: 'landmark', price: 'Free' },
    { name: 'L\'As du Fallafel', rating: 4.7, type: 'food', price: '$' },
  ];

  useEffect(() => {
    if (!window.google) return;
    
    setLoading(true);
    // Real Places API call logic would go here
    // For now, we simulate a small delay
    setTimeout(() => {
      setPlaces(mockPlaces);
      setLoading(false);
    }, 1000);
  }, [location]);

  const getIcon = (type) => {
    switch(type) {
      case 'cafe': return <Coffee size={14} />;
      case 'culture': return <Camera size={14} />;
      case 'food': return <Utensils size={14} />;
      default: return <MapPin size={14} />;
    }
  };

  return (
    <div className="nearby-experiences glass-panel">
      <div className="experiences-header">
        <h3>Nearby <span>Experiences</span></h3>
        <p>Based on {location}</p>
      </div>

      <div className="experience-list">
        {loading ? (
          <div className="loading-dots">Discovering local gems...</div>
        ) : (
          places.map((place, index) => (
            <motion.div 
              key={index}
              className="experience-card"
              whileHover={{ x: 5 }}
            >
              <div className="experience-icon-wrapper">
                {getIcon(place.type)}
              </div>
              <div className="experience-info">
                <h4>{place.name}</h4>
                <div className="experience-meta">
                  <div className="rating">
                    <Star size={12} className="star-icon" />
                    <span>{place.rating}</span>
                  </div>
                  <span className="price">{place.price}</span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default NearbyExperiences;
