import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import 'leaflet.markercluster';
import type { Attraction } from '../data/attractions';

interface Props {
   attractions: Attraction[];
   userLocation: { lat: number; lng: number } | null;
   onSelectAttraction?: (a: Attraction) => void;
   onVisit?: (id: number) => void;
}

const defaultIcon = L.icon({
   iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
   shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
   iconSize: [25, 41],
   iconAnchor: [12, 41],
   popupAnchor: [1, -34],
   shadowSize: [41, 41],
});

const userIcon = L.icon({
   iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
   shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
   iconSize: [25, 41],
   iconAnchor: [12, 41],
   popupAnchor: [1, -34],
   shadowSize: [41, 41],
});

export const ClusteredMarkers = ({ attractions, userLocation, onSelectAttraction, onVisit }: Props) => {
   const map = useMap();

   useEffect(() => {
      // Create cluster group
      const markerClusterGroup = (L as any).markerClusterGroup();

      // Add user location marker if present
      if (userLocation) {
         const userMarker = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon }).bindPopup(
            `<strong>Your Location</strong><br/>Lat: ${userLocation.lat.toFixed(4)}<br/>Lng: ${userLocation.lng.toFixed(4)}`
         );
         markerClusterGroup.addLayer(userMarker);
      }

      // Add attraction markers
      attractions.forEach((attraction) => {
         const marker = L.marker([attraction.lat, attraction.lng], { icon: defaultIcon });

         const popupContent = `
        <div style="max-width: 250px;">
          <img src="${attraction.imageUrl}" alt="${attraction.name}" style="width: 100%; height: 140px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;">
          <strong>${attraction.name}</strong>
          <p style="margin: 4px 0; font-size: 13px; color: #d32f2f; font-weight: 600;">${attraction.category}</p>
          <p style="margin: 4px 0; font-size: 13px;">${attraction.description}</p>
          <p style="margin: 4px 0; font-size: 12px; color: #555;">📍 ${attraction.address}</p>
          <p style="margin: 4px 0; font-size: 12px; color: #888;">⏰ ${attraction.openingHours}</p>
          <p style="margin: 4px 0; font-size: 12px; color: #f57c00; font-weight: 600;">⭐ ${attraction.rating}/5</p>
        </div>
      `;

         marker.bindPopup(popupContent);
         marker.on('click', () => {
            // increment visit counter (persisted) and notify parent
            onVisit?.(attraction.id);
            onSelectAttraction?.(attraction);
         });

         markerClusterGroup.addLayer(marker);
      });

      map.addLayer(markerClusterGroup);

      return () => {
         map.removeLayer(markerClusterGroup);
      };
   }, [map, attractions, userLocation, onSelectAttraction, onVisit]);

   return null;
};
