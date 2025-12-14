import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
// Register leaflet.heat plugin so `L.heatLayer` exists
import 'leaflet.heat';
import type { Attraction } from '../data/attractions';

interface Props {
   attractions: Attraction[];
   enabled: boolean;
   radius?: number;
   visits?: Record<number, number>;
}

// Heatmap overlay using leaflet.heat
export const HeatmapLayer = ({ attractions, enabled, radius = 25, visits }: Props) => {
   const map = useMap();

   useEffect(() => {
      if (!enabled) return;

      // Build points: [lat, lng, intensity]
      let points: [number, number, number][] = [];

      if (visits && Object.keys(visits).length > 0) {
         // normalize visits to 0.2..1.0
         const values = attractions.map((a) => visits[a.id] || 0);
         const max = Math.max(...values, 1);
         points = attractions.map((a) => {
            const v = (visits[a.id] || 0) / max; // 0..1
            const intensity = 0.2 + 0.8 * v;
            return [a.lat, a.lng, intensity];
         });
      } else {
         points = attractions.map((a) => [a.lat, a.lng, Math.max(0.2, a.rating / 5)]);
      }

      try {
         // @ts-ignore - leaflet.heat doesn't have types here
         if (typeof (L as any).heatLayer !== 'function') {
            console.error('leaflet.heat is not available. Make sure leaflet.heat is installed and imported.');
            return;
         }

         const heat = (L as any).heatLayer(points, { radius, blur: Math.round(radius / 2), maxZoom: 17 }).addTo(map as any);

         return () => {
            try {
               map.removeLayer(heat);
            } catch (e) {
               // ignore
            }
         };
      } catch (err) {
         console.error('Error creating heat layer', err);
      }
   }, [map, attractions, enabled, radius, visits]);

   return null;
};
