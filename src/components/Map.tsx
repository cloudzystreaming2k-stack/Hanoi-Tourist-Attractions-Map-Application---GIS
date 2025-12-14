import { MapContainer } from 'react-leaflet';
import { useEffect, useState } from 'react';
import type { Attraction } from '../data/attractions';
import type { RouteMode } from './RouteControl';
import './Map.css';
import { RouteControl } from './RouteControl';
import { ClusteredMarkers } from './ClusteredMarkers';
import { MapLayerControl } from './MapLayerControl';
import { HeatmapLayer } from './HeatmapLayer';

interface MapProps {
   attractions: Attraction[];
   userLocation: { lat: number; lng: number } | null;
   selectedAttraction?: Attraction | null;
   onSelectAttraction?: (a: Attraction) => void;
   routeMode?: RouteMode;
   onRouteInfo?: (info: { distance: string; duration: string }) => void;
   visits?: Record<number, number>;
   onVisit?: (id: number) => void;
}

export const Map = ({ attractions, userLocation, selectedAttraction, onSelectAttraction, routeMode = 'car', onRouteInfo, visits, onVisit }: MapProps) => {
   useEffect(() => {
      // reference selectedAttraction to avoid unused variable TypeScript error
      void selectedAttraction;
   }, [selectedAttraction]);
   const [heatmapEnabled, setHeatmapEnabled] = useState(false);
   const center: [number, number] = userLocation
      ? [userLocation.lat, userLocation.lng]
      : [21.0285, 105.8544]; // Default to Hoan Kiem Lake

   return (
      <MapContainer center={center} zoom={14} style={{ height: '100%', width: '100%' }}>
         {/* Map layer control - manages different base layers */}
         <MapLayerControl />

         {/* Heatmap toggle UI */}
         <div className="heatmap-toggle" title="Toggle heatmap">
            <label className={`heatmap-switch ${''}`}>
               <input
                  type="checkbox"
                  onChange={(e) => setHeatmapEnabled(e.target.checked)}
                  checked={heatmapEnabled}
               />
               <span>Heatmap</span>
            </label>
         </div>

         {heatmapEnabled && <HeatmapLayer attractions={attractions} enabled={heatmapEnabled} radius={25} visits={visits} />}

         {/* Clustered markers for better performance */}
         <ClusteredMarkers attractions={attractions} userLocation={userLocation} onSelectAttraction={onSelectAttraction} onVisit={onVisit} />

         {/* Routing: show route when user location and a selected attraction exist */}
         {userLocation && selectedAttraction && (
            <RouteControl
               from={userLocation}
               to={{ lat: selectedAttraction.lat, lng: selectedAttraction.lng }}
               mode={routeMode}
               onRouteInfo={onRouteInfo}
            />
         )}
      </MapContainer>
   );
};
