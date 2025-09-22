import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import './MapView.css';

function MapView({ mapData }) {
  if (!mapData) return null;

  return (
    <MapContainer center={mapData.center} zoom={mapData.zoom} scrollWheelZoom={true} className="map-view">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {mapData.points.map((point, index) => (
        <Marker key={index} position={point.pos}>
          <Popup>{point.tooltip}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;