import { TravelPlan } from '../types/travel';

export const MOCK_PLANS: Record<string, TravelPlan> = {
  'tokyo': {
    destination: 'Tokyo, Japan',
    startDate: '2024-10-01',
    endDate: '2024-10-03',
    travelMethod: 'Flight',
    budget: 'Moderate',
    dailyBudget: 150,
    itinerary: [
      {
        day: 1,
        activities: [
          { time: 'Morning', description: 'Visit Senso-ji Temple in Asakusa', location: 'Asakusa' },
          { time: 'Afternoon', description: 'Explore Akihabara Electric Town', location: 'Akihabara' },
          { time: 'Evening', description: 'Dinner at a themed restaurant in Shinjuku', location: 'Shinjuku' }
        ]
      },
      {
        day: 2,
        activities: [
          { time: 'Morning', description: 'Meiji Jingu Shrine walk', location: 'Harajuku' },
          { time: 'Afternoon', description: 'Harajuku street food and shopping', location: 'Harajuku' },
          { time: 'Evening', description: 'Shibuya Crossing and Hachiko Statue', location: 'Shibuya' }
        ]
      }
    ],
    foodSuggestions: [
      { name: 'Ichiran Ramen', type: 'Restaurant', rating: 4.8, description: 'Famous tonkotsu ramen with individual booths.', googleMapsLink: 'https://maps.google.com' },
      { name: 'Gram Pancakes', type: 'Cafe', rating: 4.5, description: 'Fluffy souffle pancakes.', googleMapsLink: 'https://maps.google.com' }
    ],
    nearbyAttractions: ['Tokyo Tower', 'Imperial Palace', 'Ueno Park']
  },
  'paris': {
    destination: 'Paris, France',
    startDate: '2024-11-01',
    endDate: '2024-11-03',
    travelMethod: 'Train',
    budget: 'Luxury',
    dailyBudget: 300,
    itinerary: [
      {
        day: 1,
        activities: [
          { time: 'Morning', description: 'Eiffel Tower Tour', location: 'Champ de Mars' },
          { time: 'Afternoon', description: 'Louvre Museum Exploration', location: '1st Arrondissement' },
          { time: 'Evening', description: 'Seine River Cruise', location: 'River Seine' }
        ]
      }
    ],
    foodSuggestions: [
      { name: 'Le Comptoir de La Gastronomie', type: 'Restaurant', rating: 4.7, description: 'Classic French cuisine.', googleMapsLink: 'https://maps.google.com' },
      { name: 'Angelina', type: 'Cafe', rating: 4.6, description: 'Famous hot chocolate and pastries.', googleMapsLink: 'https://maps.google.com' }
    ],
    nearbyAttractions: ['Arc de Triomphe', 'Notre Dame', 'Montmartre']
  },
  'bali': {
    destination: 'Bali, Indonesia',
    startDate: '2024-09-01',
    endDate: '2024-09-03',
    travelMethod: 'Flight',
    budget: 'Budget',
    dailyBudget: 50,
    itinerary: [
      {
        day: 1,
        activities: [
          { time: 'Morning', description: 'Surfing at Kuta Beach', location: 'Kuta' },
          { time: 'Afternoon', description: 'Uluwatu Temple Visit', location: 'Uluwatu' },
          { time: 'Evening', description: 'Seafood dinner at Jimbaran Bay', location: 'Jimbaran' }
        ]
      }
    ],
    foodSuggestions: [
      { name: 'Sisterfields', type: 'Cafe', rating: 4.6, description: 'Aussie-style brunch spot.', googleMapsLink: 'https://maps.google.com' },
      { name: 'Motel Mexicola', type: 'Restaurant', rating: 4.4, description: 'Vibrant Mexican food and music.', googleMapsLink: 'https://maps.google.com' }
    ],
    nearbyAttractions: ['Sacred Monkey Forest', 'Tegalalang Rice Terrace', 'Mount Batur']
  }
};
