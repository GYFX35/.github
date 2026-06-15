import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './GlobalMap.css';
import L from 'leaflet';

// Fix for default marker icon issue in Leaflet with Webpack/Vite
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIconRetina,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const GlobalMap = () => {
  const positions = [
    { id: 1, lat: 40.7128, lng: -74.0060, name: "New York Hub" },
    { id: 2, lat: 51.5074, lng: -0.1278, name: "London Hub" },
    { id: 3, lat: 35.6762, lng: 139.6503, name: "Tokyo Hub" },
    { id: 4, lat: -33.8688, lng: 151.2093, name: "Sydney Hub" },
  ];

  return (
    <div className="global-map-container">
      <h2>Global Access Points</h2>
      <MapContainer center={[20, 0]} zoom={2} scrollWheelZoom={false} style={{ height: '400px', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {positions.map(pos => (
          <Marker key={pos.id} position={[pos.lat, pos.lng]}>
            <Popup>
              {pos.name} <br /> Operating at 99.9% uptime.
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default GlobalMap;
