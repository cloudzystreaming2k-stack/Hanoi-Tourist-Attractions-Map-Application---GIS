import { useState, useEffect } from 'react';
import { Map } from './components/Map';
import { AttractionList } from './components/AttractionList';
import { SearchPanel } from './components/SearchPanel';
import { LocationButton } from './components/LocationButton';
import { RouteInfo } from './components/RouteInfo';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Modal } from './components/Modal';
import { AttractionDetail } from './components/AttractionDetail';
import { hanoiAttractions } from './data/attractions';
import { findNearestAttractions } from './utils/locationUtils';
import { getVisits, incVisit, type VisitsMap } from './utils/visits';
import type { Attraction } from './data/attractions';
import type { RouteMode } from './components/RouteControl';
import './App.css';

function App() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [detailAttraction, setDetailAttraction] = useState<Attraction | null>(null);
  const [filteredAttractions, setFilteredAttractions] = useState<Attraction[]>(hanoiAttractions);
  const [isLocating, setIsLocating] = useState(false);
  const [showNearest, setShowNearest] = useState(false);
  const [routeMode, setRouteMode] = useState<RouteMode>('car');
  const [routeInfo, setRouteInfo] = useState<{ distance: string; duration: string } | null>(null);
  const [visits, setVisits] = useState<VisitsMap>({});

  // Auto-center map on selected attraction
  useEffect(() => {
    if (selectedAttraction) {
      // This would scroll the map in a real implementation
      window.scrollTo({ behavior: 'smooth', top: 0 });
    }
  }, [selectedAttraction]);

  // Load visits from localStorage on mount
  useEffect(() => {
    setVisits(getVisits());
  }, []);

  const handleIncrementVisit = (id: number) => {
    incVisit(id);
    setVisits(getVisits());
  };



  const handleLocationFound = (lat: number, lng: number) => {
    setIsLocating(true);
    setTimeout(() => {
      setUserLocation({ lat, lng });
      setIsLocating(false);
    }, 500);
  };

  const handleShowNearest = () => {
    if (userLocation) {
      const nearest = findNearestAttractions(hanoiAttractions, userLocation.lat, userLocation.lng, 10);
      setFilteredAttractions(nearest);
      setShowNearest(true);
    }
  };

  const handleShowAll = () => {
    setFilteredAttractions(hanoiAttractions);
    setShowNearest(false);
  };

  return (
    <div className="app">
      <div className="sidebar">
        <div className="header">
          <h1>🗺️ Hanoi Tourist Map</h1>
          <p className="subtitle">Find the nearest attractions</p>
        </div>
        <div className="sidebar-content">
          <LocationButton onLocationFound={handleLocationFound} isLoading={isLocating} />

          {userLocation && (
            <div className="location-info">
              <p>
                📍 Your location: <strong>{userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}</strong>
              </p>
              <div className="action-buttons">
                <button
                  className={`action-btn ${showNearest ? 'active' : ''}`}
                  onClick={handleShowNearest}
                >
                  ⭐ Show Nearest (Top 10)
                </button>
                <button className="action-btn" onClick={handleShowAll}>
                  📍 Show All Attractions
                </button>
              </div>
            </div>
          )}

          {userLocation && selectedAttraction && (
            <RouteInfo
              distance={routeInfo?.distance || null}
              duration={routeInfo?.duration || null}
              mode={routeMode}
              onModeChange={setRouteMode}
            />
          )}

          <SearchPanel attractions={hanoiAttractions} onSearchResults={setFilteredAttractions} />

          <AttractionList
            attractions={filteredAttractions}
            userLocation={userLocation}
            selectedAttraction={selectedAttraction}
            onSelectAttraction={(attraction) => {
              setSelectedAttraction(attraction);
              setDetailAttraction(attraction);
            }}
            onVisit={handleIncrementVisit}
          />
        </div>
      </div>

      <div className="map-container-wrapper">
        <ErrorBoundary>
          <Map
            attractions={filteredAttractions}
            userLocation={userLocation}
            selectedAttraction={selectedAttraction}
            onSelectAttraction={(attraction) => {
              setSelectedAttraction(attraction);
              setDetailAttraction(attraction);
            }}
            routeMode={routeMode}
            onRouteInfo={setRouteInfo}
            visits={visits}
            onVisit={handleIncrementVisit}
          />
        </ErrorBoundary>
      </div>

      {/* Detail Modal */}
      <Modal isOpen={!!detailAttraction} onClose={() => setDetailAttraction(null)}>
        {detailAttraction && <AttractionDetail attraction={detailAttraction} onClose={() => setDetailAttraction(null)} />}
      </Modal>
    </div>
  );
}

export default App;
