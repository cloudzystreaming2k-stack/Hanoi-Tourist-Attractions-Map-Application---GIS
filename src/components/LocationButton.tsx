import { useState, useEffect } from 'react';
import './LocationButton.css';

interface LocationButtonProps {
   onLocationFound: (lat: number, lng: number) => void;
   isLoading: boolean;
}

export const LocationButton = ({ onLocationFound, isLoading }: LocationButtonProps) => {
   const [error, setError] = useState<string | null>(null);

   useEffect(() => {
      // Auto-clear error message after 3 seconds
      if (error) {
         const timer = setTimeout(() => setError(null), 3000);
         return () => clearTimeout(timer);
      }
   }, [error]);

   const handleGetLocation = () => {
      setError(null);

      if (!navigator.geolocation) {
         setError('Geolocation is not supported by your browser');
         return;
      }

      if (isLoading) return;

      navigator.geolocation.getCurrentPosition(
         (position) => {
            onLocationFound(position.coords.latitude, position.coords.longitude);
            setError(null);
         },
         (error) => {
            if (error.code === error.PERMISSION_DENIED) {
               setError('Permission denied. Please enable location access.');
            } else if (error.code === error.POSITION_UNAVAILABLE) {
               setError('Location information is unavailable.');
            } else if (error.code === error.TIMEOUT) {
               setError('Location request timed out.');
            } else {
               setError('An error occurred while retrieving location.');
            }
         },
         {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
         }
      );
   };

   return (
      <div className="location-button-container">
         <button
            className={`location-btn ${isLoading ? 'loading' : ''}`}
            onClick={handleGetLocation}
            disabled={isLoading}
            title="Get your current location"
         >
            {isLoading ? (
               <>
                  <span className="spinner"></span>
                  <span>Finding location...</span>
               </>
            ) : (
               <>
                  <span>📍</span>
                  <span>Find My Location</span>
               </>
            )}
         </button>
         {error && <div className="error-message">{error}</div>}
      </div>
   );
};
