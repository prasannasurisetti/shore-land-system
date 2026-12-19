import React, { useState } from 'react';
import { LandParcel, InfrastructureProject } from '../types';
import { Bot, Sparkles, AlertTriangle, CheckCircle, ShieldCheck, TrendingUp, X } from 'lucide-react';

interface AiRiskModalProps {
  parcel: LandParcel;
  project?: InfrastructureProject;
  onClose: () => void;
}

export const AiRiskModal: React.FC<AiRiskModalProps> = ({ parcel, project, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<{
    riskScore: number;
    riskLevel: string;
    prediction: string;
    recommendations: string[];
  } | null>({
    riskScore: parcel.riskScore,
    riskLevel: parcel.riskScore > 70 ? 'High' : parcel.riskScore > 40 ? 'Medium' : 'Low',
    prediction: `Estimated timeline impact: ${parcel.riskScore > 50 ? '30-45 days potential delay due to documentation or dispute factors.' : 'On track for timely acquisition.'}`,
    recommendations: parcel.riskFactors
  });

  const runAiAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/risk-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parcel, project })
      });
      const data = await res.json();
      if (data.success) {
        setAnalysis({
          riskScore: data.riskScore,
          riskLevel: data.riskLevel,
          prediction: data.prediction,
          recommendations: data.recommendations
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden text-white animate-in fade-in zoom-in duration-200">
        <div className="bg-gradient-to-r from-teal-900/60 to-slate-900 p-6 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold">SHORE AI Intelligent Risk & Delay Predictor</h3>
              <p className="text-xs text-slate-400">Powered by Gemini AI • Parcel: {parcel.surveyNumber} ({parcel.district})</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800/80 border border-slate-700/80 p-4 rounded-xl">
              <span className="text-xs text-slate-400 block mb-1">AI Risk Score</span>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-black ${
                  (analysis?.riskScore || 0) > 60 ? 'text-rose-400' : (analysis?.riskScore || 0) > 30 ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {analysis?.riskScore}%
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-300 font-medium">
                  {analysis?.riskLevel} Risk
                </span>
              </div>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 p-4 rounded-xl md:col-span-2">
              <span className="text-xs text-slate-400 block mb-1">Timeline & Delay Prediction</span>
              <p className="text-sm text-slate-200 leading-snug">{analysis?.prediction}</p>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700/80 p-4 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> AI Mitigation Recommendations
            </h4>
            <ul className="space-y-2">
              {analysis?.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 bg-slate-800 p-2.5 rounded-lg border border-slate-700/50">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-slate-950 p-4 border-t border-slate-800 flex justify-between items-center">
          <button
            onClick={runAiAnalysis}
            disabled={loading}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {loading ? 'Analyzing with Gemini AI...' : 'Re-Run Deep AI Analysis'}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
