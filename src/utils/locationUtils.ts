import type { Attraction } from '../data/attractions';

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param lat1 Latitude of first point
 * @param lon1 Longitude of first point
 * @param lat2 Latitude of second point
 * @param lon2 Longitude of second point
 * @returns Distance in kilometers
 */
export const calculateDistance = (
   lat1: number,
   lon1: number,
   lat2: number,
   lon2: number
): number => {
   const R = 6371; // Earth's radius in kilometers
   const dLat = ((lat2 - lat1) * Math.PI) / 180;
   const dLon = ((lon2 - lon1) * Math.PI) / 180;
   const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
   return R * c;
};

/**
 * Find nearest attractions to a given location
 * @param attractions List of attractions
 * @param userLat User's latitude
 * @param userLng User's longitude
 * @param limit Maximum number of attractions to return
 * @returns Sorted list of attractions by distance
 */
export const findNearestAttractions = (
   attractions: Attraction[],
   userLat: number,
   userLng: number,
   limit: number = 5
): (Attraction & { distance: number })[] => {
   return attractions
      .map((attraction) => ({
         ...attraction,
         distance: calculateDistance(userLat, userLng, attraction.lat, attraction.lng),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, limit);
};

/**
 * Filter attractions by category
 * @param attractions List of attractions
 * @param category Category to filter by
 * @returns Filtered attractions
 */
export const filterByCategory = (attractions: Attraction[], category: string): Attraction[] => {
   if (!category || category === 'All') {
      return attractions;
   }
   return attractions.filter((a) => a.category === category);
};

/**
 * Search attractions by name or description
 * @param attractions List of attractions
 * @param query Search query
 * @returns Matching attractions
 */
export const searchAttractions = (attractions: Attraction[], query: string): Attraction[] => {
   const lowerQuery = query.toLowerCase();
   return attractions.filter(
      (a) =>
         a.name.toLowerCase().includes(lowerQuery) ||
         a.description.toLowerCase().includes(lowerQuery) ||
         a.address.toLowerCase().includes(lowerQuery)
   );
};
