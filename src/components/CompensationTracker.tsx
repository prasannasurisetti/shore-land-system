import React, { useState } from 'react';
import { LandParcel } from '../types';
import { IndianRupee, ShieldCheck, CheckCircle2, Clock, Send, Printer, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CompensationTrackerProps {
  parcels: LandParcel[];
  onDisburse: (parcelId: string) => void;
}

export const CompensationTracker: React.FC<CompensationTrackerProps> = ({ parcels, onDisburse }) => {
  const [selectedParcel, setSelectedParcel] = useState<LandParcel>(parcels[0]);

  const handlePay = (parcelId: string) => {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    onDisburse(parcelId);
  };

  const totalCalculated = parcels.reduce((acc, p) => acc + p.calculatedCompensationINR, 0);
  const totalPaid = parcels.filter(p => p.compensationDetails?.disbursementStatus === 'Paid')
    .reduce((acc, p) => acc + p.calculatedCompensationINR, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <span className="text-xs text-slate-400 block mb-1">Total Compensation Liability</span>
          <div className="text-2xl font-bold text-white flex items-center gap-1">
            <IndianRupee className="w-6 h-6 text-teal-400" /> {(totalCalculated / 10000000).toFixed(2)} Cr
          </div>
          <span className="text-xs text-teal-400 mt-2 block">Statutory Act 2013 compliant</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <span className="text-xs text-slate-400 block mb-1">Successfully Disbursed</span>
          <div className="text-2xl font-bold text-emerald-400 flex items-center gap-1">
            <IndianRupee className="w-6 h-6" /> {(totalPaid / 10000000).toFixed(2)} Cr
          </div>
          <span className="text-xs text-emerald-400 mt-2 block">Direct Bank Transfer (DBT)</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <span className="text-xs text-slate-400 block mb-1">Disbursement Rate</span>
          <div className="text-2xl font-bold text-cyan-400">
            {Math.round((totalPaid / (totalCalculated || 1)) * 100)}%
          </div>
          <span className="text-xs text-cyan-400 mt-2 block">Real-time Aadhaar-linked escrow</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Parcel list */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-3">
          <h3 className="font-bold text-white text-sm mb-2">Select Land Parcel</h3>
          <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
            {parcels.map(p => (
              <div
                key={p.id}
                onClick={() => setSelectedParcel(p)}
                className={`p-3.5 rounded-xl border cursor-pointer transition ${
                  selectedParcel.id === p.id ? 'bg-teal-950/40 border-teal-500/50' : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-white">{p.surveyNumber}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                    p.compensationDetails?.disbursementStatus === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' :
                    p.compensationDetails?.disbursementStatus === 'Processing' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-slate-700 text-slate-300'
                  }`}>
                    {p.compensationDetails?.disbursementStatus || 'Pending'}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{p.ownerName}</p>
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-700/50 text-xs">
                  <span className="text-slate-400">Compensation:</span>
                  <span className="font-bold text-emerald-400">₹{(p.calculatedCompensationINR / 100000).toFixed(2)} Lakhs</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl lg:col-span-2 space-y-6">
          <div className="flex justify-between items-start border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs text-teal-400 font-mono">Survey: {selectedParcel.surveyNumber}</span>
              <h3 className="text-lg font-bold text-white mt-0.5">Compensation Calculation Statement</h3>
              <p className="text-xs text-slate-400">Owner: {selectedParcel.ownerName} ({selectedParcel.ownerAadhaarMasked})</p>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full font-bold ${
              selectedParcel.compensationDetails?.disbursementStatus === 'Paid' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
            }`}>
              Status: {selectedParcel.compensationDetails?.disbursementStatus || 'Pending'}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block mb-1">Base Market Value</span>
              <span className="text-base font-bold text-white">₹{(selectedParcel.compensationDetails?.baseMarketValue || 0).toLocaleString()}</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block mb-1">Solatium (30%)</span>
              <span className="text-base font-bold text-white">₹{(selectedParcel.compensationDetails?.solatium30 || 0).toLocaleString()}</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block mb-1">Multiplier Factor</span>
              <span className="text-base font-bold text-white">{selectedParcel.compensationDetails?.multiplierFactor || 2.0}x (Rural)</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block mb-1">Utility / Structures</span>
              <span className="text-base font-bold text-white">₹{(selectedParcel.compensationDetails?.utilityValue || 0).toLocaleString()}</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-950/60 to-slate-900 border border-teal-500/30 p-5 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-xs text-teal-300 font-semibold uppercase tracking-wider block mb-1">Total Payable Compensation</span>
              <div className="text-3xl font-black text-emerald-400 flex items-center gap-1">
                ₹{selectedParcel.calculatedCompensationINR.toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-400 mt-1 block">Account: {selectedParcel.compensationDetails?.bankAccountMasked}</span>
            </div>

            {selectedParcel.compensationDetails?.disbursementStatus !== 'Paid' ? (
              <button
                onClick={() => handlePay(selectedParcel.id)}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-emerald-900/30 transition"
              >
                <Send className="w-4 h-4" /> Disburse via DBT
              </button>
            ) : (
              <div className="text-right">
                <span className="px-4 py-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Disbursed Successfully
                </span>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">TxID: {selectedParcel.compensationDetails.transactionId}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
