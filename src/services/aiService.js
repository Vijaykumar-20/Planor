import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error("Planor Configuration Error: VITE_GEMINI_API_KEY is missing from environment variables.");
}

const genAI = new GoogleGenerativeAI(apiKey);

export const generateAIItinerary = async (prefs) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `Generate a travel itinerary for ${prefs.destination} for ${prefs.days} days. 
    Budget: ${prefs.budget}. Vibe: ${prefs.vibe}.
    Return ONLY a JSON object in this format:
    {
      "title": "Title of the trip",
      "activities": [
        { "day": "Day 1", "title": "Activity name", "time": "HH:MM", "location": "Location name", "weather": "sunny/cloudy", "type": "travel/activity/leisure" }
      ]
    }`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean up the response if Gemini wraps it in markdown code blocks
    const cleanedText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Gemini AI Error:", error);
    
    // Check if it's a quota error (429) or other API failure
    if (error.message.includes("quota") || error.status === 429 || error.message.includes("429")) {
      console.warn("API Quota Exceeded. Falling back to local dynamic generator...");
      
      // Return a smart fallback itinerary so the demo continues working
      return {
        title: `${prefs.vibe.charAt(0).toUpperCase() + prefs.vibe.slice(1)} Escape to ${prefs.destination}`,
        activities: [
          { day: 'Day 1', title: 'Arrival & City Walk', time: '14:00', location: 'City Center', weather: 'sunny', type: 'travel' },
          { day: 'Day 2', title: 'Local Cultural Tour', time: '10:00', location: 'Historic District', weather: 'sunny', type: 'activity' },
          { day: 'Day 2', title: 'Sunset Dinner', time: '18:30', location: 'Riverside Restaurant', weather: 'clear', type: 'food' },
          { day: 'Day 3', title: 'Nature Exploration', time: '09:00', location: 'National Park', weather: 'cloudy', type: 'activity' }
        ].slice(0, Math.min(4, prefs.days * 2)) // Scale based on days
      };
    }
    
    throw error;
  }
};
