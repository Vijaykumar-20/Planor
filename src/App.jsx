import React, { useState } from 'react';
import Header from './components/Layout/Header';
import Timeline from './components/Dashboard/Timeline';
import ItineraryGenerator from './components/Dashboard/ItineraryGenerator';
import BudgetCalculator from './components/Dashboard/BudgetCalculator';
import NearbyExperiences from './components/Dashboard/NearbyExperiences';
import WeatherWidget from './components/Dashboard/WeatherWidget';
import RoutePlanner from './components/Dashboard/RoutePlanner';
import './App.css';

function App() {
  const [activeTrip, setActiveTrip] = useState(null);

  const handleTripGenerated = (trip) => {
    setActiveTrip(trip);
  };

  return (
    <div className="planor-app">
      <div className="bg-gradient-overlay"></div>
      
      <Header />
      
      <main className="app-main">
        <section className="hero-section">
          <div className="hero-content animate-fade-in">
            <span className="badge">AI-Powered Experience Engine</span>
            <h1>Crafting Your <span>Unique</span> Journey</h1>
            <p>Planor dynamically adapts to your preferences, constraints, and real-time updates for a seamless travel experience.</p>
            
            <ItineraryGenerator onGenerated={handleTripGenerated} />
          </div>
        </section>

        <div className="dashboard-grid">
          <div className="dashboard-main">
            <RoutePlanner activities={activeTrip?.activities} />
            <Timeline activities={activeTrip?.activities} title={activeTrip?.title} />
          </div>
          <aside className="dashboard-sidebar">
            <WeatherWidget location={activeTrip?.destination || "Paris"} />
            <BudgetCalculator totalBudget={activeTrip?.budget === 'luxury' ? 5000 : 2500} />
            <NearbyExperiences location={activeTrip?.destination || "Paris"} />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
