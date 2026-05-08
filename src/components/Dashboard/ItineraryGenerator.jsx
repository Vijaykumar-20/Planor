import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, MapPin, Calendar, DollarSign, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { saveTrip } from '../../services/tripService';
import { generateAIItinerary } from '../../services/aiService';
import { logTripGeneration } from '../../services/firebase';
import './ItineraryGenerator.css';

const ItineraryGenerator = ({ onGenerated }) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    destination: '',
    days: 3,
    budget: 'moderate',
    vibe: 'adventure'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to generate an itinerary!");
      return;
    }
    
    console.log("Generating itinerary for:", formData.destination);
    setLoading(true);
    
    try {
      const aiTrip = await generateAIItinerary(formData);
      
      const tripId = await saveTrip(user.uid, {
        ...aiTrip,
        destination: formData.destination,
        days: formData.days,
        budget: formData.budget,
        vibe: formData.vibe,
      });
      logTripGeneration(formData.destination, formData.vibe);
      onGenerated({ id: tripId, ...aiTrip });
      setIsOpen(false);
    } catch (error) {
      console.error("DETAILED_GENERATION_ERROR:", error);
      const errorMessage = error.message || "Unknown error occurred";
      alert(`AI Generation Failed!\n\nError: ${errorMessage}\n\nCheck your browser console (F12) for the full stack trace.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="generator-wrapper">
      <button className="btn-primary generate-btn-main" onClick={() => setIsOpen(true)}>
        <Sparkles size={18} />
        <span>Generate AI Itinerary</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="modal-overlay">
            <motion.div 
              className="modal-content glass-panel"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>

              <div className="modal-header">
                <Sparkles className="icon-sparkle" />
                <h2>Plan Your <span>Next Adventure</span></h2>
                <p>AI will craft a personalized itinerary for you.</p>
              </div>

              <form onSubmit={handleSubmit} className="generator-form">
                <div className="form-group">
                  <label><MapPin size={16} /> Destination</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Bali, Paris, Tokyo" 
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label><Calendar size={16} /> Days</label>
                    <input 
                      type="number" 
                      min="1" max="14" 
                      value={formData.days}
                      onChange={(e) => setFormData({ ...formData, days: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label><DollarSign size={16} /> Budget</label>
                    <select 
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="budget">Budget</option>
                      <option value="moderate">Moderate</option>
                      <option value="luxury">Luxury</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label><Zap size={16} /> Vibe</label>
                  <div className="vibe-options">
                    {['adventure', 'relaxed', 'culture', 'foodie'].map(v => (
                      <button 
                        key={v}
                        type="button"
                        className={`vibe-btn ${formData.vibe === v ? 'active' : ''}`}
                        onClick={() => setFormData({ ...formData, vibe: v })}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="submit-btn btn-primary" disabled={loading}>
                  {loading ? "Generating Magic..." : "Generate Itinerary"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ItineraryGenerator;
