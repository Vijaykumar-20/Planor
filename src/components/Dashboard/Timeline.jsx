import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Calendar as CalendarIcon, Activity, CheckCircle, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { syncTripToCalendar } from '../../services/calendarService';
import './Timeline.css';

const TimelineItem = ({ day, title, time, location, weather, type, isLast }) => {
  return (
    <motion.div 
      className="timeline-item"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="timeline-marker">
        <div className="marker-dot"></div>
        {!isLast && <div className="marker-line"></div>}
      </div>
      
      <div className="timeline-content glass-panel">
        <div className="timeline-header-info">
          <span className="day-badge">{day}</span>
          <span className={`type-badge ${type}`}>{type}</span>
        </div>
        
        <h3 className="timeline-title">{title}</h3>
        
        <div className="timeline-details">
          <div className="detail">
            <Clock size={14} />
            <span>{time}</span>
          </div>
          <div className="detail">
            <MapPin size={14} />
            <span>{location}</span>
          </div>
          <div className="detail">
            <Activity size={14} />
            <span>{weather}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Timeline = ({ activities: dynamicActivities, title: dynamicTitle }) => {
  const { accessToken } = useAuth();
  const [syncing, setSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  const defaultActivities = [
    { day: 'Day 1', title: 'Arrival & Hotel Check-in', time: '14:00', location: 'Male Atoll', weather: 'sunny', type: 'travel' },
    { day: 'Day 2', title: 'Snorkeling at Coral Reef', time: '10:00', location: 'Baa Atoll', weather: 'sunny', type: 'activity' },
    { day: 'Day 3', title: 'Sunset Cruise', time: '17:30', location: 'Dhigu Island', weather: 'cloudy', type: 'leisure' },
    { day: 'Day 4', title: 'Spa & Wellness Day', time: '11:00', location: 'Resort Spa', weather: 'sunny', type: 'leisure' },
  ];

  const activities = dynamicActivities || defaultActivities;
  const title = dynamicTitle || "Your Adventure";

  const handleSync = async () => {
    if (!accessToken) {
      alert("Please log in again to grant Google Calendar permissions.");
      return;
    }

    setSyncing(true);
    try {
      const count = await syncTripToCalendar({ title, activities }, accessToken);
      if (count > 0) {
        setSyncSuccess(true);
        setTimeout(() => setSyncSuccess(false), 3000);
      } else {
        alert("Failed to sync. Please try again.");
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="timeline-container">
      <div className="timeline-header">
        <div>
          <h2>{title} <span>Timeline</span></h2>
          <p>Dynamic itinerary based on your preferences</p>
        </div>
        <button 
          className={`sync-btn ${syncSuccess ? 'success' : ''}`}
          onClick={handleSync}
          disabled={syncing || syncSuccess}
        >
          {syncSuccess ? (
            <><CheckCircle size={16} /> Synced!</>
          ) : syncing ? (
            <><RefreshCw size={16} className="spin" /> Syncing...</>
          ) : (
            <><CalendarIcon size={16} /> Add to Calendar</>
          )}
        </button>
      </div>
      
      <div className="timeline-list">
        {activities.map((item, index) => (
          <TimelineItem key={index} {...item} isLast={index === activities.length - 1} />
        ))}
      </div>
    </div>
  );
};

export default Timeline;
