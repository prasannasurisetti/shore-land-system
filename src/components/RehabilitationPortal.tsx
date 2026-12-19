import React from 'react';
import { LandParcel } from '../types';
import { Home, Briefcase, Award, CheckCircle2, Clock, Users } from 'lucide-react';

interface RehabilitationPortalProps {
  parcels: LandParcel[];
}

export const RehabilitationPortal: React.FC<RehabilitationPortalProps> = ({ parcels }) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Home className="w-6 h-6 text-teal-400" /> Rehabilitation & Resettlement (R&R) Portal
        </h2>
        <p className="text-sm text-slate-400">Manage housing allotments, skill development training, and employment assistance for displaced families.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <span className="text-xs text-slate-400 block mb-1">Housing Units Allotted</span>
          <div className="text-2xl font-bold text-white flex items-center gap-2">
            <Home className="w-6 h-6 text-cyan-400" /> 142 / 180
          </div>
          <span className="text-xs text-cyan-400 mt-2 block">78% resettlement completion</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <span className="text-xs text-slate-400 block mb-1">Skill Training Enrolled</span>
          <div className="text-2xl font-bold text-indigo-400 flex items-center gap-2">
            <Award className="w-6 h-6" /> 95 Candidates
          </div>
          <span className="text-xs text-indigo-400 mt-2 block">PMKVY industry partnership</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <span className="text-xs text-slate-400 block mb-1">Employment Placements</span>
          <div className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
            <Briefcase className="w-6 h-6" /> 64 Placed
          </div>
          <span className="text-xs text-emerald-400 mt-2 block">Industrial corridor contractors</span>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="font-bold text-white text-sm">Displaced Families R&R Status Tracker</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-3 px-4 font-semibold">Survey No</th>
                <th className="py-3 px-4 font-semibold">Head of Family</th>
                <th className="py-3 px-4 font-semibold">Housing Allotment</th>
                <th className="py-3 px-4 font-semibold">Employment Support</th>
                <th className="py-3 px-4 font-semibold">Skill Training</th>
                <th className="py-3 px-4 font-semibold">One-Time Grant</th>
                <th className="py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {parcels.map(p => {
                const r = p.rehabilitationPackage || {
                  housingAllotted: false,
                  employmentAssistance: false,
                  skillTrainingOpted: false,
                  oneTimeAllowance: 500000,
                  status: 'Pending'
                };
                return (
                  <tr key={p.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-white">{p.surveyNumber}</td>
                    <td className="py-3 px-4 font-medium text-slate-200">{p.ownerName}</td>
                    <td className="py-3 px-4">
                      {r.housingAllotted ? (
                        <span className="text-emerald-400 font-medium">Allotted</span>
                      ) : (
                        <span className="text-slate-500">Pending</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {r.employmentAssistance ? (
                        <span className="text-cyan-400 font-medium">Eligible</span>
                      ) : (
                        <span className="text-slate-500">N/A</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {r.skillTrainingOpted ? (
                        <span className="text-indigo-400 font-medium">Opted</span>
                      ) : (
                        <span className="text-slate-500">Declined</span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono">₹{r.oneTimeAllowance.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full font-semibold text-[10px] ${
                        r.status === 'Settled' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        r.status === 'Allocated' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' :
                        'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
