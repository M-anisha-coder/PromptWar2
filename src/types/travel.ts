export interface Activity {
  time: 'Morning' | 'Afternoon' | 'Evening';
  description: string;
  location: string;
}

export interface DayPlan {
  day: number;
  activities: Activity[];
}

export interface FoodSuggestion {
  name: string;
  type: 'Popular Food' | 'Cafe' | 'Restaurant';
  rating: number;
  description: string;
  googleMapsLink: string;
}

export interface TravelPlan {
  destination: string;
  startDate: string;
  endDate: string;
  travelMethod: string;
  budget: string;
  dailyBudget: number;
  itinerary: DayPlan[];
  foodSuggestions: FoodSuggestion[];
  nearbyAttractions: string[];
}

export interface TravelFormData {
  startDate: string;
  endDate: string;
  destination: string;
  travelMethod: string;
  budget: string;
}
