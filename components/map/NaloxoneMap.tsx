"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// Αν έχεις ήδη το CSS στο app/globals.css, μπορείς να σβήσεις την παρακάτω γραμμή.
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useState } from "react";

type Point = { id: string; name: string; lat: number; lng: number; type?: string };

// Default Leaflet icon (ώστε να φαίνονται σωστά τα pins)
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function NaloxoneMap() {
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    fetch("/data/points.json")
      .then((r) => r.json())
      .then(setPoints)
      .catch(() => setPoints([]));
  }, []);

  return (
    <div className="rounded-2xl overflow-hidden ring-1 ring-slate-200">
      <MapContainer center={[38.2466, 21.7346]} zoom={6} style={{ height: 420, width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {points.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]} icon={icon}>
            <Popup>
              <div className="text-sm">
                <div className="font-semibold">{p.name}</div>
                {p.type && <div className="text-slate-600">Τύπος: {p.type}</div>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
