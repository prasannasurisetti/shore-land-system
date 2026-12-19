import React, { useState } from 'react';
import { Grievance, LandParcel } from '../types';
import { MessageSquareWarning, Bot, CheckCircle, Clock, Plus, Sparkles, AlertCircle } from 'lucide-react';

interface GrievancePortalProps {
  grievances: Grievance[];
  parcels: LandParcel[];
  onSubmitGrievance: (g: Omit<Grievance, 'id' | 'submittedAt' | 'status'>) => void;
  onResolveGrievance: (id: string, notes: string) => void;
}

export const GrievancePortal: React.FC<GrievancePortalProps> = ({
  grievances,
  parcels,
  onSubmitGrievance,
  onResolveGrievance
}) => {
  const [showModal, setShowModal] = useState(false);
  const [parcelId, setParcelId] = useState(parcels[0]?.id || '');
  const [category, setCategory] = useState<Grievance['category']>('Compensation Dispute');
  const [description, setDescription] = useState('');
  const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(null);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parcel = parcels.find(p => p.id === parcelId);
    if (!parcel) return;

    onSubmitGrievance({
      parcelId: parcel.id,
      surveyNumber: parcel.surveyNumber,
      landownerName: parcel.ownerName,
      category,
      description
    });
    setDescription('');
    setShowModal(false);
  };

  const consultAi = async (grv: Grievance) => {
    setSelectedGrievance(grv);
    setAiLoading(true);
    setAiResponse(null);
    try {
      const parcel = parcels.find(p => p.id === grv.parcelId);
      const res = await fetch('/api/ai/grievance-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grievance: grv, parcel })
      });
      const data = await res.json();
      if (data.success) {
        setAiResponse(data.suggestedResolution);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <MessageSquareWarning className="w-6 h-6 text-amber-400" /> Landowner Grievance Redressal Portal
          </h2>
          <p className="text-sm text-slate-400">File, review, and AI-assist dispute resolutions for acquired land parcels.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg transition"
        >
          <Plus className="w-4 h-4" /> File New Grievance
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {grievances.map((grv) => (
          <div key={grv.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                  grv.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                  grv.status === 'Under Review' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                  'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {grv.status}
                </span>
                <span className="text-xs text-slate-500 font-mono">{grv.surveyNumber}</span>
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">{grv.category}</h4>
                <p className="text-xs text-teal-400 mt-0.5">Landowner: {grv.landownerName}</p>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/60 p-3 rounded-xl border border-slate-700/50">
                "{grv.description}"
              </p>
              {grv.resolutionNotes && (
                <div className="bg-emerald-950/30 border border-emerald-800/50 p-2.5 rounded-xl text-xs text-emerald-300">
                  <span className="font-bold block mb-0.5">Resolution Notes:</span>
                  {grv.resolutionNotes}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => consultAi(grv)}
                className="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-medium flex items-center gap-1.5 transition"
              >
                <Bot className="w-3.5 h-3.5" /> AI Legal Assist
              </button>
              {grv.status !== 'Resolved' && (
                <button
                  onClick={() => {
                    const notes = prompt('Enter resolution notes:');
                    if (notes) onResolveGrievance(grv.id, notes);
                  }}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition"
                >
                  Resolve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* File Grievance Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden text-white p-6 space-y-4">
            <h3 className="text-lg font-bold">File Land Acquisition Grievance</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Select Land Parcel</label>
                <select
                  value={parcelId}
                  onChange={(e) => setParcelId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                >
                  {parcels.map(p => (
                    <option key={p.id} value={p.id}>{p.surveyNumber} - {p.projectName} ({p.ownerName})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Grievance Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="Compensation Dispute">Compensation Dispute</option>
                  <option value="Boundary Clarification">Boundary Clarification</option>
                  <option value="Delay in Disbursement">Delay in Disbursement</option>
                  <option value="R&R Grievance">R&R Grievance</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Detailed Description</label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your issue clearly with survey number and supporting facts..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold shadow-lg"
                >
                  Submit Grievance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Assistant Modal for Grievance */}
      {selectedGrievance && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden text-white p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <Bot className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold">SHORE AI Legal Assistant</h3>
                <p className="text-xs text-slate-400">Analysis for {selectedGrievance.surveyNumber}</p>
              </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-2">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Gemini AI Recommendation</span>
              {aiLoading ? (
                <div className="py-6 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5 animate-spin text-teal-400" /> Analyzing land acquisition act statutes...
                </div>
              ) : (
                <p className="text-sm text-slate-200 leading-relaxed">{aiResponse || selectedGrievance.aiSuggestedResponse}</p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedGrievance(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
