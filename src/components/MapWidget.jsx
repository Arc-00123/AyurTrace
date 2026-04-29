import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const MapWidget = ({ batches = [], center = [22.9734, 78.6569], zoom = 4, height = "400px" }) => {
  return (
    <div style={{ height, width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        {batches.map((batch, index) => {
          if (!batch.location || !batch.location.lat || !batch.location.lng) return null;
          
          let color = '#3b82f6';
          if (batch.status === 'Quality Verified') color = '#eab308';
          if (batch.status === 'Manufactured into Product') color = '#22c55e';

          return (
            <CircleMarker 
              key={`${batch.batchId}-${index}`}
              center={[batch.location.lat, batch.location.lng]}
              radius={8}
              pathOptions={{ fillColor: color, color: '#fff', weight: 2, fillOpacity: 0.8 }}
            >
              <Popup>
                <div>
                  <strong>{batch.species || batch.product}</strong><br/>
                  <small>Batch ID: {batch.batchId}</small><br/>
                  <small>Status: {batch.status}</small><br/>
                  <small>Location: {batch.location.name}</small>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default MapWidget;
