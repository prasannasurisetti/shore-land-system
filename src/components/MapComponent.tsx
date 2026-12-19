import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon } from 'react-leaflet';
import L from 'leaflet';
import { LandParcel } from '../types';
import { MapPin, ShieldAlert, CheckCircle2, Clock, FileText } from 'lucide-react';

// Fix Leaflet marker icon issue in Vite
import 'leaflet/dist/leaflet.css';

interface MapComponentProps {
  parcels: LandParcel[];
  selectedParcelId?: string;
  onSelectParcel: (parcel: LandParcel) => void;
}

const getStatusColor = (status: LandParcel['status']) => {
  switch (status) {
    case 'Registered': return '#3b82f6'; // blue
    case 'Under Survey': return '#eab308'; // yellow
    case 'Document Verification': return '#f97316'; // orange
    case 'District Approved': return '#06b6d4'; // cyan
    case 'Gov Approved': return '#8b5cf6'; // purple
    case 'Compensation Calculated': return '#6366f1'; // indigo
    case 'Disbursed': return '#10b981'; // green
    case 'Rehabilitated': return '#059669'; // dark green
    case 'Disputed': return '#ef4444'; // red
    default: return '#6b7280';
  }
};

export const MapComponent: React.FC<MapComponentProps> = ({
  parcels,
  selectedParcelId,
  onSelectParcel
}) => {
  const center: [number, number] = parcels.length > 0 ? parcels[0].coordinates : [18.5204, 73.8567];

  return (
    <div className="w-full h-[520px] rounded-2xl overflow-hidden shadow-xl border border-slate-700 relative z-10">
      <MapContainer
        center={center}
        zoom={11}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors & SHORE GIS'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {parcels.map((parcel) => {
          const isSelected = parcel.id === selectedParcelId;
          const color = getStatusColor(parcel.status);

          return (
            <React.Fragment key={parcel.id}>
              {/* Parcel Polygon Boundary */}
              {parcel.polygonCoordinates && parcel.polygonCoordinates.length > 0 && (
                <Polygon
                  positions={parcel.polygonCoordinates}
                  pathOptions={{
                    color: color,
                    fillColor: color,
                    fillOpacity: isSelected ? 0.5 : 0.25,
                    weight: isSelected ? 3 : 2
                  }}
                />
              )}

              {/* Marker at Center */}
              <Marker
                position={parcel.coordinates}
                eventHandlers={{
                  click: () => onSelectParcel(parcel)
                }}
              >
                <Popup>
                  <div className="p-2 max-w-xs font-sans">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded text-white" style={{ backgroundColor: color }}>
                        {parcel.status}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">{parcel.surveyNumber}</span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{parcel.projectName}</h4>
                    <p className="text-xs text-slate-600 mt-1">Owner: <span className="font-semibold">{parcel.ownerName}</span></p>
                    <p className="text-xs text-slate-600">Area: <span className="font-semibold">{parcel.areaAcres} Acres</span></p>
                    <p className="text-xs text-slate-600">Compensation: <span className="font-semibold text-emerald-600">₹{(parcel.calculatedCompensationINR / 10000000).toFixed(2)} Cr</span></p>
                    <div className="mt-2 pt-2 border-t border-slate-200 flex justify-between items-center">
                      <span className="text-[10px] text-rose-600 font-medium">AI Risk: {parcel.riskScore}%</span>
                      <button
                        onClick={() => onSelectParcel(parcel)}
                        className="px-2.5 py-1 bg-slate-900 text-white text-xs rounded hover:bg-slate-800 transition"
                      >
                        Inspect Parcel
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* Map Legend Overlay */}
      <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md text-white p-3 rounded-xl border border-slate-700 shadow-2xl text-xs z-[400] max-w-xs">
        <h5 className="font-bold mb-2 text-teal-400 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" /> SHORE GIS Land Grid
        </h5>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px] text-slate-300">
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Disbursed</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span> District Approved</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Gov Approved</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span> Under Survey</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> Disputed</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Registered</div>
        </div>
      </div>
    </div>
  );
};
