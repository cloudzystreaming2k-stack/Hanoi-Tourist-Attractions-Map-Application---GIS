import { useEffect, useState } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

export type RouteMode = 'car' | 'foot' | 'bike';

interface Props {
   from: { lat: number; lng: number } | null;
   to: { lat: number; lng: number } | null;
   mode?: RouteMode;
   onRouteInfo?: (info: { distance: string; duration: string }) => void;
}

export const RouteControl = ({ from, to, mode = 'car', onRouteInfo }: Props) => {
   const map = useMap();
   const [routeControl, setRouteControl] = useState<any>(null);

   useEffect(() => {
      if (!from || !to) {
         if (routeControl) {
            try {
               routeControl.remove();
               setRouteControl(null);
            } catch (e) {
               console.error('Error removing route control:', e);
            }
         }
         return;
      }

      try {
         // Profile mapping: OSRM uses car, foot, bike
         const osrmProfile = mode === 'car' ? 'car' : mode === 'bike' ? 'bike' : 'foot';

         // Remove old control if exists
         if (routeControl) {
            try {
               routeControl.remove();
            } catch (e) {
               console.error('Error removing old route control:', e);
            }
         }

         // Create routing control with specified profile
         const control = (L as any).Routing.control({
            waypoints: [L.latLng(from.lat, from.lng), L.latLng(to.lat, to.lng)],
            router: (L as any).Routing.osrmv1({
               serviceUrl: `https://router.project-osrm.org/route/v1/${osrmProfile}`,
            }),
            lineOptions: { styles: [{ color: '#6772e5', weight: 5 }] },
            showAlternatives: false,
            fitSelectedRoute: true,
            addWaypoints: false,
            routeWhileDragging: false,
         })
            .on('routesfound', (e: any) => {
               try {
                  if (e.routes && e.routes[0]) {
                     const route = e.routes[0];
                     const distance = (route.summary.totalDistance / 1000).toFixed(2);
                     const duration = Math.round(route.summary.totalTime / 60);
                     onRouteInfo?.({
                        distance: `${distance} km`,
                        duration: `${duration} min`,
                     });
                  }
               } catch (err) {
                  console.error('Error processing route:', err);
               }
            })
            .on('routingerror', (e: any) => {
               console.error('Routing error:', e);
            })
            .addTo(map as any);

         setRouteControl(control);

         return () => {
            try {
               if (control) {
                  control.remove();
               }
            } catch (e) {
               console.error('Error in cleanup:', e);
            }
         };
      } catch (err) {
         console.error('Error creating route control:', err);
      }
   }, [map, from, to, mode, onRouteInfo]);

   return null;
};
