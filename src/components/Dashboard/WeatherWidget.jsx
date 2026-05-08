import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, CloudRain, Wind, Thermometer, AlertTriangle } from 'lucide-react';
import './WeatherWidget.css';

const WeatherWidget = ({ location = "Paris" }) => {
  const [weather, setWeather] = useState({
    temp: 22,
    condition: 'Sunny',
    humidity: 45,
    wind: 12,
    alert: 'Perfect for outdoor walks!'
  });

  // Mock weather update based on location change
  useEffect(() => {
    const conditions = ['Sunny', 'Rainy', 'Cloudy', 'Partly Cloudy'];
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    
    setWeather({
      temp: Math.floor(Math.random() * 15) + 15,
      condition: randomCondition,
      humidity: Math.floor(Math.random() * 40) + 30,
      wind: Math.floor(Math.random() * 20) + 5,
      alert: randomCondition === 'Rainy' ? 'Heavy rain expected. Consider indoor activities.' : 'Clear skies expected today!'
    });
  }, [location]);

  const getWeatherIcon = (condition) => {
    switch(condition) {
      case 'Rainy': return <CloudRain className="weather-main-icon rainy" />;
      case 'Sunny': return <Sun className="weather-main-icon sunny" />;
      default: return <Sun className="weather-main-icon partly-cloudy" />;
    }
  };

  return (
    <motion.div 
      className="weather-widget glass-panel animate-fade-in"
      whileHover={{ scale: 1.02 }}
    >
      <div className="weather-top">
        <div className="temp-section">
          <h2>{weather.temp}°</h2>
          <p>{weather.condition}</p>
        </div>
        {getWeatherIcon(weather.condition)}
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <Thermometer size={14} />
          <span>{weather.humidity}% Hum.</span>
        </div>
        <div className="detail-item">
          <Wind size={14} />
          <span>{weather.wind} km/h</span>
        </div>
      </div>

      <div className={`weather-alert ${weather.condition === 'Rainy' ? 'warning' : 'info'}`}>
        {weather.condition === 'Rainy' ? <AlertTriangle size={16} /> : <Sun size={16} />}
        <span>{weather.alert}</span>
      </div>
    </motion.div>
  );
};

export default WeatherWidget;
