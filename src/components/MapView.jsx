import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icon issue in Leaflet + React
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";

const defaultIcon = L.icon({
  iconUrl: markerIconPng,
  shadowUrl: markerShadowPng,
  iconAnchor: [12, 41],
});

export default function MapView() {
  // Example locations
  const locations = [
    { id: 1, name: "Mangrove Plantation", coords: [22.5726, 88.3639] }, // Kolkata
    { id: 2, name: "Wetland Restoration", coords: [21.1702, 72.8311] }, // Surat
    { id: 3, name: "Soil Carbon Project", coords: [19.0760, 72.8777] }, // Mumbai
  ];

  return (
    <MapContainer
      center={[22.5726, 88.3639]} // Initial center (Kolkata)
      zoom={5}
      scrollWheelZoom={true}
      className="h-full w-full rounded-2xl"
    >
      {/* Map layer */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Markers */}
      {locations.map((loc) => (
        <Marker
          key={loc.id}
          position={loc.coords}
          icon={defaultIcon}
        >
          <Popup>
            <h3 className="font-bold">{loc.name}</h3>
            <p>📍 {loc.coords[0].toFixed(4)}, {loc.coords[1].toFixed(4)}</p>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
