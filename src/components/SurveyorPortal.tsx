import React, { useState } from 'react';
import { LandParcel } from '../types';
import { Camera, Compass, CheckCircle2, Upload, MapPin, Layers } from 'lucide-react';

interface SurveyorPortalProps {
  parcels: LandParcel[];
  onUpdateSurvey: (parcelId: string, surveyData: any) => void;
}

export const SurveyorPortal: React.FC<SurveyorPortalProps> = ({ parcels, onUpdateSurvey }) => {
  const [selectedParcel, setSelectedParcel] = useState<LandParcel>(parcels[0]);
  const [soilType, setSoilType] = useState(selectedParcel?.surveyReport?.soilType || 'Black Cotton Soil');
  const [structuresCount, setStructuresCount] = useState(selectedParcel?.surveyReport?.structuresCount || 1);
  const [treesCount, setTreesCount] = useState(selectedParcel?.surveyReport?.treesCount || 25);
  const [remarks, setRemarks] = useState(selectedParcel?.surveyReport?.remarks || '');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSurvey(selectedParcel.id, {
      surveyorName: 'Kiran Kulkarni',
      surveyDate: new Date().toISOString().split('T')[0],
      soilType,
      structuresCount: Number(structuresCount),
      treesCount: Number(treesCount),
      remarks,
      photos: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600'
      ]
    });
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Compass className="w-6 h-6 text-teal-400" /> Field Surveyor DGPS & Inspection Portal
        </h2>
        <p className="text-sm text-slate-400">Record GPS boundary coordinates, soil inspection, tree counts, and geotagged photographs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-3">
          <h3 className="font-bold text-white text-sm">Assigned Parcels</h3>
          <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
            {parcels.map(p => (
              <div
                key={p.id}
                onClick={() => {
                  setSelectedParcel(p);
                  setSoilType(p.surveyReport?.soilType || '');
                  setStructuresCount(p.surveyReport?.structuresCount || 0);
                  setTreesCount(p.surveyReport?.treesCount || 0);
                  setRemarks(p.surveyReport?.remarks || '');
                }}
                className={`p-3.5 rounded-xl border cursor-pointer transition ${
                  selectedParcel.id === p.id ? 'bg-teal-950/40 border-teal-500/50' : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-white">{p.surveyNumber}</span>
                  <span className="text-[10px] text-teal-400 font-mono">{p.district}</span>
                </div>
                <p className="text-xs text-slate-400">{p.projectName}</p>
                <div className="mt-2 text-[11px] text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-rose-500" /> Lat: {p.coordinates[0]}, Lng: {p.coordinates[1]}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-bold text-white text-base">Inspection Form — {selectedParcel.surveyNumber}</h3>
              <p className="text-xs text-slate-400">Project: {selectedParcel.projectName}</p>
            </div>
            {successMsg && (
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 animate-bounce">
                <CheckCircle2 className="w-4 h-4" /> Inspection Logged Successfully
              </span>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Soil Type</label>
                <input
                  type="text"
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Structures Count</label>
                <input
                  type="number"
                  value={structuresCount}
                  onChange={(e) => setStructuresCount(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Trees Count</label>
                <input
                  type="number"
                  value={treesCount}
                  onChange={(e) => setTreesCount(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Field Inspection Remarks</label>
              <textarea
                rows={3}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-teal-500"
                placeholder="Enter observations regarding crop status, fencing, boundary pillars..."
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Geotagged Site Photos</label>
              <div className="grid grid-cols-2 gap-4">
                {selectedParcel.surveyReport?.photos?.map((url, i) => (
                  <div key={i} className="relative rounded-xl overflow-hidden border border-slate-700 h-36">
                    <img src={url} alt="Site" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-slate-900/80 text-[10px] text-white rounded font-mono">
                      GPS Tagged & Verified
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold shadow-lg transition flex items-center gap-2"
              >
                <Upload className="w-4 h-4" /> Submit Survey Report
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
