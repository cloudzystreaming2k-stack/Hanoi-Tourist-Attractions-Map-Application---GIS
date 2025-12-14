import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export const MapLayerControl = () => {
   const map = useMap();
   const controlRef = useRef<L.Control.Layers | null>(null);

   useEffect(() => {
      // Skip if already initialized
      if (controlRef.current) return;

      // Define base layers
      const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
         attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
         maxZoom: 19,
      });

      const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
         attribution: '&copy; Esri, DigitalGlobe, Earthstar Geographics',
         maxZoom: 19,
      });

      const terrainLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
         attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
         maxZoom: 17,
      });

      const darkLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
         attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
         maxZoom: 20,
      });

      const lightLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
         attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
         maxZoom: 20,
      });

      const tonerLayer = L.tileLayer('https://{s}.tile.stamen.com/toner/{z}/{x}/{y}.png', {
         attribution: '&copy; <a href="https://stamen.com">Stamen Design</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
         maxZoom: 20,
      });

      // Base layers object
      const baseLayers = {
         'OpenStreetMap': osmLayer,
         'Satellite': satelliteLayer,
         'Terrain': terrainLayer,
         'Dark Mode': darkLayer,
         'Light Mode': lightLayer,
         'Toner': tonerLayer,
      };

      // Set default layer
      osmLayer.addTo(map);

      // Add layer control only once
      const control = L.control.layers(baseLayers, {}, { position: 'topright' }).addTo(map);
      controlRef.current = control;

      return () => {
         // Remove on unmount
         if (controlRef.current) {
            map.removeControl(controlRef.current);
            controlRef.current = null;
         }
      };
   }, [map]);

   return null;
};
