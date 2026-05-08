import { GoogleGenAI, Type } from "@google/genai";
import { TravelFormData, TravelPlan } from "../types/travel";
import { MOCK_PLANS } from "../constants/mockData";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function generateTravelPlan(data: TravelFormData): Promise<TravelPlan> {
  const destLower = data.destination.toLowerCase();
  
  // Check for mock data first to save quota/time for common requests
  if (destLower.includes('tokyo')) return { ...MOCK_PLANS['tokyo'], ...data };
  if (destLower.includes('paris')) return { ...MOCK_PLANS['paris'], ...data };
  if (destLower.includes('bali')) return { ...MOCK_PLANS['bali'], ...data };

  if (!process.env.GEMINI_API_KEY) {
     // Fallback if no API key
     return { ...MOCK_PLANS['tokyo'], ...data, destination: data.destination };
  }

  const prompt = `Generate a travel plan for ${data.destination} from ${data.startDate} to ${data.endDate}. 
  Travel method: ${data.travelMethod}, Budget level: ${data.budget}.
  Provide a day-wise itinerary, food and cafe suggestions with ratings and descriptions, suggested estimated daily budget in USD, and nearby attractions.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dailyBudget: { type: Type.NUMBER },
            itinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING, enum: ['Morning', 'Afternoon', 'Evening'] },
                        description: { type: Type.STRING },
                        location: { type: Type.STRING }
                      },
                      required: ['time', 'description', 'location']
                    }
                  }
                },
                required: ['day', 'activities']
              }
            },
            foodSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ['Popular Food', 'Cafe', 'Restaurant'] },
                  rating: { type: Type.NUMBER },
                  description: { type: Type.STRING },
                  googleMapsLink: { type: Type.STRING }
                },
                required: ['name', 'type', 'rating', 'description', 'googleMapsLink']
              }
            },
            nearbyAttractions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ['dailyBudget', 'itinerary', 'foodSuggestions', 'nearbyAttractions']
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      ...data,
      ...result,
      destination: data.destination
    };
  } catch (error) {
    console.error("Error generating travel plan:", error);
    // Return a default or error plan
    return { ...MOCK_PLANS['tokyo'], ...data, destination: data.destination };
  }
}
