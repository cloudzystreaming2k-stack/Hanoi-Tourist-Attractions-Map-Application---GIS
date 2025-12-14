import { useState } from 'react';
import type { Attraction } from '../data/attractions';
import { calculateDistance } from '../utils/locationUtils';
import './AttractionList.css';

interface AttractionListProps {
   attractions: Attraction[];
   userLocation: { lat: number; lng: number } | null;
   selectedAttraction: Attraction | null;
   onSelectAttraction: (attraction: Attraction) => void;
   onVisit?: (id: number) => void;
}

export const AttractionList = ({
   attractions,
   userLocation,
   selectedAttraction,
   onSelectAttraction,
   onVisit,
}: AttractionListProps) => {
   const [sortBy, setSortBy] = useState<'name' | 'distance' | 'rating'>('name');

   const getSortedAttractions = () => {
      const sorted = [...attractions];

      if (sortBy === 'distance' && userLocation) {
         sorted.sort((a, b) => {
            const distA = calculateDistance(userLocation.lat, userLocation.lng, a.lat, a.lng);
            const distB = calculateDistance(userLocation.lat, userLocation.lng, b.lat, b.lng);
            return distA - distB;
         });
      } else if (sortBy === 'rating') {
         sorted.sort((a, b) => b.rating - a.rating);
      } else {
         sorted.sort((a, b) => a.name.localeCompare(b.name));
      }

      return sorted;
   };

   const sortedAttractions = getSortedAttractions();

   return (
      <div className="attraction-list">
         <div className="list-header">
            <h2>Tourist Attractions</h2>
            <div className="sort-controls">
               <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
                  <option value="name">Sort by Name</option>
                  {userLocation && <option value="distance">Sort by Distance</option>}
                  <option value="rating">Sort by Rating</option>
               </select>
            </div>
         </div>

         <div className="attractions-container">
            {sortedAttractions.map((attraction) => {
               const distance = userLocation
                  ? calculateDistance(userLocation.lat, userLocation.lng, attraction.lat, attraction.lng)
                  : null;

               return (
                  <div
                     key={attraction.id}
                     className={`attraction-card ${selectedAttraction?.id === attraction.id ? 'selected' : ''}`}
                     onClick={() => {
                        onVisit?.(attraction.id);
                        onSelectAttraction(attraction);
                     }}
                  >
                     <div className="card-header">
                        <h3>{attraction.name}</h3>
                        <span className="category-badge">{attraction.category}</span>
                     </div>

                     <p className="description">{attraction.description}</p>

                     <div className="card-details">
                        <div className="address">
                           <span>📍</span>
                           <span>{attraction.address}</span>
                        </div>

                        <div className="rating">
                           <span>⭐</span>
                           <span>{attraction.rating}/5</span>
                        </div>

                        {distance !== null && (
                           <div className="distance">
                              <span>📏</span>
                              <span>{distance.toFixed(2)} km away</span>
                           </div>
                        )}
                     </div>
                  </div>
               );
            })}
         </div>

         {attractions.length === 0 && (
            <div className="no-results">
               <p>No attractions found</p>
            </div>
         )}
      </div>
   );
};
