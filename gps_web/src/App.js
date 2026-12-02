import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow, Polyline } from '@react-google-maps/api';
import axios from 'axios';
import ApiKeyWarning from './components/ApiKeyWarning';
import './App.css';

const mapContainerStyle = {
  width: '100%',
  height: '100vh',
};

const defaultCenter = {
  lat: 25.1,
  lng: -77.6,
};

function App() {
  const [locations, setLocations] = useState([]);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [center, setCenter] = useState(defaultCenter);
  const [loading, setLoading] = useState(true);

  // Fetchar ubicaciones del backend
  const fetchLocations = async () => {
    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3000';
      const response = await axios.get(`${backendUrl}/api/locations`);
      if (response.data.data && response.data.data.length > 0) {
        setLocations(response.data.data);
        
        // Centrar el mapa en la última ubicación
        const lastLocation = response.data.data[response.data.data.length - 1];
        setCenter({
          lat: lastLocation.latitude,
          lng: lastLocation.longitude,
        });
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching locations:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocations();
    
    // Actualizar cada 3 segundos (configurable)
    const refreshInterval = parseInt(process.env.REACT_APP_REFRESH_INTERVAL || '3000');
    const interval = setInterval(fetchLocations, refreshInterval);
    return () => clearInterval(interval);
  }, []);

  // Preparar coordenadas para la polyline
  const polylineCoordinates = locations.map((loc) => ({
    lat: loc.latitude,
    lng: loc.longitude,
  }));

  return (
    <>
      <ApiKeyWarning />
      <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY || "AIzaSyDummy123456789"}>
        <div className="app">
        <div className="header">
          <h1>🗺️ GPS Tracker - Mapa en Tiempo Real</h1>
          <div className="info">
            <p>Ubicaciones registradas: <strong>{locations.length}</strong></p>
            {locations.length > 0 && (
              <p>
                Última ubicación: <strong>
                  ({locations[locations.length - 1].latitude.toFixed(6)}, {locations[locations.length - 1].longitude.toFixed(6)})
                </strong>
              </p>
            )}
            <button onClick={fetchLocations} className="refresh-btn">🔄 Actualizar Ahora</button>
          </div>
        </div>

        {loading ? (
          <div className="loading">Cargando mapa...</div>
        ) : (
          <GoogleMap mapContainerStyle={mapContainerStyle} center={center} zoom={12}>
            {/* Polyline con todas las ubicaciones */}
            {polylineCoordinates.length > 1 && (
              <Polyline
                path={polylineCoordinates}
                options={{
                  strokeColor: '#4285F4',
                  strokeOpacity: 0.8,
                  strokeWeight: 2,
                }}
              />
            )}

            {/* Marcadores */}
            {locations.map((location, index) => (
              <Marker
                key={location.id}
                position={{
                  lat: location.latitude,
                  lng: location.longitude,
                }}
                onClick={() => setSelectedMarker(index)}
                title={`Punto ${index + 1}`}
              />
            ))}

            {/* Info Window */}
            {selectedMarker !== null && locations[selectedMarker] && (
              <InfoWindow
                position={{
                  lat: locations[selectedMarker].latitude,
                  lng: locations[selectedMarker].longitude,
                }}
                onCloseClick={() => setSelectedMarker(null)}
              >
                <div className="info-window">
                  <h3>Punto #{selectedMarker + 1}</h3>
                  <p><strong>Lat:</strong> {locations[selectedMarker].latitude.toFixed(6)}</p>
                  <p><strong>Lon:</strong> {locations[selectedMarker].longitude.toFixed(6)}</p>
                  <p><strong>Precisión:</strong> {locations[selectedMarker].accuracy?.toFixed(2)}m</p>
                  <p><strong>Altitud:</strong> {locations[selectedMarker].altitude?.toFixed(2)}m</p>
                  <p><strong>Hora:</strong> {new Date(locations[selectedMarker].timestamp).toLocaleString()}</p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        )}

        {/* Sidebar con lista de ubicaciones */}
        <div className="sidebar">
          <h2>📍 Ubicaciones</h2>
          <div className="locations-list">
            {locations.map((location, index) => (
              <div
                key={location.id}
                className="location-item"
                onClick={() => {
                  setSelectedMarker(index);
                  setCenter({
                    lat: location.latitude,
                    lng: location.longitude,
                  });
                }}
              >
                <div className="location-number">#{index + 1}</div>
                <div className="location-details">
                  <p><strong>{location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</strong></p>
                  <p className="time">{new Date(location.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </LoadScript>
    </>
  );
}

export default App;
