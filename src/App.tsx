import React, { useState } from 'react';
import { 
  Building2, MapPin, IndianRupee, ShieldCheck, Users, Compass, 
  BarChart3, FileText, AlertTriangle, CheckCircle2, Search, Filter, 
  Plus, Bot, ChevronRight, Menu, X, LogOut, Sparkles, Home, MessageSquareWarning 
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, 
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend 
} from 'recharts';

import { UserRole, UserProfile, LandParcel, InfrastructureProject, Grievance, AuditLog } from './types';
import { MOCK_USERS, MOCK_PROJECTS, MOCK_PARCELS, MOCK_GRIEVANCES, MOCK_AUDIT_LOGS } from './data/mockData';
import { MapComponent } from './components/MapComponent';
import { AiRiskModal } from './components/AiRiskModal';
import { GrievancePortal } from './components/GrievancePortal';
import { CompensationTracker } from './components/CompensationTracker';
import { RehabilitationPortal } from './components/RehabilitationPortal';
import { SurveyorPortal } from './components/SurveyorPortal';
import { AuditLogs } from './components/AuditLogs';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(MOCK_USERS[0]); // Default Super Admin
  const [activeTab, setActiveTab] = useState<'dashboard' | 'map' | 'projects' | 'parcels' | 'compensation' | 'rehabilitation' | 'survey' | 'grievances' | 'audit'>('dashboard');
  
  const [projects, setProjects] = useState<InfrastructureProject[]>(MOCK_PROJECTS);
  const [parcels, setParcels] = useState<LandParcel[]>(MOCK_PARCELS);
  const [grievances, setGrievances] = useState<Grievance[]>(MOCK_GRIEVANCES);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(MOCK_AUDIT_LOGS);

  const [selectedParcelForAi, setSelectedParcelForAi] = useState<LandParcel | null>(null);
  const [selectedParcelForDetail, setSelectedParcelForDetail] = useState<LandParcel | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Role switching helper for Hackathon judges
  const handleRoleSwitch = (role: UserRole) => {
    const user = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    setCurrentUser(user);
    // Switch to relevant default tab
    if (role === 'landowner') setActiveTab('parcels');
    else if (role === 'field_surveyor') setActiveTab('survey');
    else if (role === 'project_manager') setActiveTab('projects');
    else setActiveTab('dashboard');
  };

  // Actions
  const handleStatusChange = (parcelId: string, newStatus: LandParcel['status']) => {
    setParcels(prev => prev.map(p => {
      if (p.id === parcelId) {
        return { ...p, status: newStatus };
      }
      return p;
    }));

    // Add audit log
    const updatedParcel = parcels.find(p => p.id === parcelId);
    if (updatedParcel) {
      const newLog: AuditLog = {
        id: `aud_${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        userId: currentUser.uid,
        userName: currentUser.name,
        role: currentUser.role,
        action: `Updated Status to ${newStatus}`,
        targetType: 'Parcel',
        targetId: updatedParcel.surveyNumber,
        details: `Parcel status progressed to ${newStatus} by ${currentUser.name}`
      };
      setAuditLogs([newLog, ...auditLogs]);
    }
  };

  const handleDisburse = (parcelId: string) => {
    setParcels(prev => prev.map(p => {
      if (p.id === parcelId && p.compensationDetails) {
        return {
          ...p,
          status: 'Disbursed',
          compensationDetails: {
            ...p.compensationDetails,
            disbursementStatus: 'Paid',
            transactionId: `UTIBK${Math.floor(100000000000 + Math.random() * 900000000000)}`,
            disbursedDate: new Date().toISOString().split('T')[0]
          }
        };
      }
      return p;
    }));
  };

  const handleAddGrievance = (g: Omit<Grievance, 'id' | 'submittedAt' | 'status'>) => {
    const newG: Grievance = {
      ...g,
      id: `grv_${Date.now()}`,
      status: 'Open',
      submittedAt: new Date().toISOString().split('T')[0],
      aiSuggestedResponse: 'Automated review initiated under Land Acquisition Act Section 64.'
    };
    setGrievances([newG, ...grievances]);
  };

  const handleResolveGrievance = (id: string, notes: string) => {
    setGrievances(prev => prev.map(g => g.id === id ? { ...g, status: 'Resolved', resolutionNotes: notes } : g));
  };

  const handleUpdateSurvey = (parcelId: string, surveyReport: any) => {
    setParcels(prev => prev.map(p => p.id === parcelId ? { ...p, status: 'Document Verification', surveyReport } : p));
  };

  // Filtered parcels
  const filteredParcels = parcels.filter(p => {
    const matchesSearch = p.surveyNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.district.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesOwner = currentUser.role !== 'landowner' || p.ownerName === currentUser.name;
    return matchesSearch && matchesStatus && matchesOwner;
  });

  // Chart data
  const statusCounts = parcels.reduce((acc: any, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(statusCounts).map(key => ({ name: key, value: statusCounts[key] }));
  const COLORS = ['#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#6366f1'];

  const budgetChartData = projects.map(proj => ({
    name: proj.code,
    Budget: proj.budgetINR / 10000000,
    Spent: proj.spentINR / 10000000
  }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans selection:bg-teal-500 selection:text-white">
      
      {/* Left Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 hidden md:flex">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-black text-lg tracking-wider text-white">SHORE</h1>
            <p className="text-[10px] text-teal-400 font-medium tracking-wide">National Land System</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'dashboard' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" /> National Dashboard
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'map' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" /> GIS Land Grid Map
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'projects' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Building2 className="w-4 h-4" /> Infrastructure Projects
          </button>

          <button
            onClick={() => setActiveTab('parcels')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'parcels' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" /> Land Parcels & Workflow
          </button>

          <button
            onClick={() => setActiveTab('compensation')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'compensation' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <IndianRupee className="w-4 h-4" /> Compensation & DBT
          </button>

          <button
            onClick={() => setActiveTab('rehabilitation')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'rehabilitation' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4" /> Rehabilitation (R&R)
          </button>

          {currentUser.role === 'field_surveyor' && (
            <button
              onClick={() => setActiveTab('survey')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
                activeTab === 'survey' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" /> Field Survey Portal
            </button>
          )}

          <button
            onClick={() => setActiveTab('grievances')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'grievances' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <MessageSquareWarning className="w-4 h-4" /> Grievance Redressal
          </button>

          {currentUser.role === 'super_admin' && (
            <button
              onClick={() => setActiveTab('audit')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition ${
                activeTab === 'audit' ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> Immutable Audit Logs
            </button>
          )}
        </nav>

        {/* Hackathon Role Switcher Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <label className="block text-[11px] font-bold text-teal-400 uppercase tracking-wider mb-2">
            Hackathon Role Switcher
          </label>
          <select
            value={currentUser.role}
            onChange={(e) => handleRoleSwitch(e.target.value as UserRole)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-teal-500"
          >
            <option value="super_admin">Super Admin (Dr. Rajesh)</option>
            <option value="government_officer">Gov Officer (Ananya, IAS)</option>
            <option value="district_officer">District Officer (Vikramaditya)</option>
            <option value="project_manager">Project Manager (Siddharth)</option>
            <option value="landowner">Landowner (Rameshwar Patil)</option>
            <option value="field_surveyor">Field Surveyor (Kiran Kulkarni)</option>
          </select>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Navbar */}
        <header className="h-20 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-8 flex items-center justify-between z-20">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-teal-500/10 border border-teal-500/30 text-teal-400 rounded-full text-xs font-bold uppercase tracking-wider">
              SHORE Hackathon 2026 • Active Role: {currentUser.role.replace('_', ' ').toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-slate-800/80 border border-slate-700/80 px-4 py-2 rounded-xl">
              <img src={currentUser.avatar} alt="Avatar" className="w-8 h-8 rounded-full object-cover border border-teal-500" />
              <div>
                <h4 className="text-xs font-bold text-white">{currentUser.name}</h4>
                <p className="text-[10px] text-slate-400">{currentUser.department}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* National Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
                  <span className="text-xs text-slate-400 block mb-1">Total Land Acquisition</span>
                  <div className="text-3xl font-black text-white">1,450 Acres</div>
                  <span className="text-xs text-teal-400 mt-2 block flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 78% National Target Met
                  </span>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
                  <span className="text-xs text-slate-400 block mb-1">Total Compensation Disbursed</span>
                  <div className="text-3xl font-black text-emerald-400">₹74.5 Cr</div>
                  <span className="text-xs text-emerald-400 mt-2 block">Direct Bank Transfer (DBT)</span>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
                  <span className="text-xs text-slate-400 block mb-1">Active Infrastructure Projects</span>
                  <div className="text-3xl font-black text-cyan-400">4 Corridors</div>
                  <span className="text-xs text-cyan-400 mt-2 block">High-Speed Rail & Expressways</span>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
                  <span className="text-xs text-slate-400 block mb-1">AI Risk & Delay Index</span>
                  <div className="text-3xl font-black text-amber-400">Low Risk</div>
                  <span className="text-xs text-amber-400 mt-2 block">Gemini AI predictive engine active</span>
                </div>
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
                  <h3 className="text-sm font-bold text-white mb-4">Infrastructure Corridor Budgets vs Spent (₹ Crores)</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={budgetChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 12 }} />
                        <Legend />
                        <Bar dataKey="Budget" fill="#0d9488" radius={[6, 6, 0, 0]} />
                        <Bar dataKey="Spent" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
                  <h3 className="text-sm font-bold text-white mb-4">Land Parcel Status Distribution</h3>
                  <div className="h-72 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={4}
                          dataKey="value"
                          label={({ name, percent }) => `${name} (${(((percent as number) || 0) * 100).toFixed(0)}%)`}
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* GIS Quick Map Preview */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-white text-base">National GIS Land Grid & Corridor Map</h3>
                    <p className="text-xs text-slate-400">Live Leaflet integration showing polygon parcels across Maharashtra corridors</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('map')}
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold transition flex items-center gap-1.5"
                  >
                    Open Fullscreen GIS <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <MapComponent parcels={parcels} onSelectParcel={(p) => setSelectedParcelForAi(p)} />
              </div>

            </div>
          )}

          {/* GIS MAP TAB */}
          {activeTab === 'map' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <MapPin className="w-6 h-6 text-teal-400" /> GIS Land Parcel Inspector & Polygon Grid
                  </h2>
                  <p className="text-sm text-slate-400">Click any parcel marker or boundary polygon to inspect land titles, survey data, and run Gemini AI risk checks.</p>
                </div>
              </div>

              <MapComponent parcels={parcels} onSelectParcel={(p) => setSelectedParcelForAi(p)} />
            </div>
          )}

          {/* INFRASTRUCTURE PROJECTS TAB */}
          {activeTab === 'projects' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Building2 className="w-6 h-6 text-teal-400" /> National Infrastructure Projects
                  </h2>
                  <p className="text-sm text-slate-400">Monitor high-speed corridors, expressways, and industrial smart zones.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map(proj => (
                  <div key={proj.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-xs px-2.5 py-1 bg-teal-500/20 text-teal-400 border border-teal-500/30 rounded font-mono font-bold">
                        {proj.code}
                      </span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                        proj.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                        proj.status === 'Compensation Phase' ? 'bg-cyan-500/20 text-cyan-400' :
                        'bg-amber-500/20 text-amber-400'
                      }`}>
                        {proj.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-white text-base">{proj.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">Category: {proj.category} • State: {proj.state}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Required Acres</span>
                        <span className="text-sm font-bold text-white">{proj.totalAcresRequired} Acres</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Acquired Acres</span>
                        <span className="text-sm font-bold text-emerald-400">{proj.acquiredAcres} Acres</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Total Budget</span>
                        <span className="text-sm font-bold text-cyan-400">₹{(proj.budgetINR / 10000000).toFixed(0)} Cr</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-slate-800 text-xs">
                      <span className="text-slate-400">Project Manager: <strong className="text-white">{proj.projectManager}</strong></span>
                      <span className="text-amber-400 font-semibold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> AI Risk: {proj.aiDelayRisk} ({proj.aiPredictedDelayDays}d delay)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LAND PARCELS & WORKFLOW TAB */}
          {activeTab === 'parcels' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <FileText className="w-6 h-6 text-teal-400" /> Land Parcels & Approval Workflow
                  </h2>
                  <p className="text-sm text-slate-400">End-to-end multi-tier approval tracking from registration to disbursement.</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-1 md:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Search survey no, owner..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Registered">Registered</option>
                    <option value="Under Survey">Under Survey</option>
                    <option value="District Approved">District Approved</option>
                    <option value="Gov Approved">Gov Approved</option>
                    <option value="Disbursed">Disbursed</option>
                    <option value="Disputed">Disputed</option>
                  </select>
                </div>
              </div>

              {/* Parcels Table */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="py-3 px-4 font-semibold">Survey No</th>
                        <th className="py-3 px-4 font-semibold">Project</th>
                        <th className="py-3 px-4 font-semibold">Owner & Aadhaar</th>
                        <th className="py-3 px-4 font-semibold">Area</th>
                        <th className="py-3 px-4 font-semibold">Compensation</th>
                        <th className="py-3 px-4 font-semibold">Status</th>
                        <th className="py-3 px-4 font-semibold">AI Risk</th>
                        <th className="py-3 px-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {filteredParcels.map(parcel => (
                        <tr key={parcel.id} className="hover:bg-slate-800/40 transition">
                          <td className="py-3 px-4 font-mono font-bold text-white">{parcel.surveyNumber}</td>
                          <td className="py-3 px-4 text-slate-300">{parcel.projectName}</td>
                          <td className="py-3 px-4">
                            <span className="font-semibold text-white block">{parcel.ownerName}</span>
                            <span className="text-[10px] text-slate-400 font-mono">{parcel.ownerAadhaarMasked}</span>
                          </td>
                          <td className="py-3 px-4 font-medium">{parcel.areaAcres} Acres</td>
                          <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                            ₹{(parcel.calculatedCompensationINR / 100000).toFixed(2)}L
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2.5 py-1 rounded-full font-semibold text-[10px] ${
                              parcel.status === 'Disbursed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                              parcel.status === 'Gov Approved' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                              parcel.status === 'District Approved' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' :
                              parcel.status === 'Disputed' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                              'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            }`}>
                              {parcel.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => setSelectedParcelForAi(parcel)}
                              className={`px-2 py-1 rounded font-bold text-[10px] flex items-center gap-1 ${
                                parcel.riskScore > 60 ? 'bg-rose-500/20 text-rose-400' :
                                parcel.riskScore > 30 ? 'bg-amber-500/20 text-amber-400' :
                                'bg-emerald-500/20 text-emerald-400'
                              }`}
                            >
                              <Bot className="w-3 h-3" /> {parcel.riskScore}% Risk
                            </button>
                          </td>
                          <td className="py-3 px-4 text-right space-x-2">
                            {currentUser.role === 'district_officer' && parcel.status === 'Under Survey' && (
                              <button
                                onClick={() => handleStatusChange(parcel.id, 'District Approved')}
                                className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-semibold text-[10px]"
                              >
                                Approve (District)
                              </button>
                            )}
                            {currentUser.role === 'government_officer' && parcel.status === 'District Approved' && (
                              <button
                                onClick={() => handleStatusChange(parcel.id, 'Gov Approved')}
                                className="px-2.5 py-1 bg-purple-600 hover:bg-purple-500 text-white rounded font-semibold text-[10px]"
                              >
                                Approve (Gov)
                              </button>
                            )}
                            <button
                              onClick={() => setSelectedParcelForDetail(parcel)}
                              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded font-semibold text-[10px]"
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* COMPENSATION TAB */}
          {activeTab === 'compensation' && (
            <div className="animate-in fade-in duration-300">
              <CompensationTracker parcels={parcels} onDisburse={handleDisburse} />
            </div>
          )}

          {/* REHABILITATION TAB */}
          {activeTab === 'rehabilitation' && (
            <div className="animate-in fade-in duration-300">
              <RehabilitationPortal parcels={parcels} />
            </div>
          )}

          {/* SURVEYOR PORTAL TAB */}
          {activeTab === 'survey' && (
            <div className="animate-in fade-in duration-300">
              <SurveyorPortal parcels={parcels} onUpdateSurvey={handleUpdateSurvey} />
            </div>
          )}

          {/* GRIEVANCES TAB */}
          {activeTab === 'grievances' && (
            <div className="animate-in fade-in duration-300">
              <GrievancePortal
                grievances={grievances}
                parcels={parcels}
                onSubmitGrievance={handleAddGrievance}
                onResolveGrievance={handleResolveGrievance}
              />
            </div>
          )}

          {/* AUDIT LOGS TAB */}
          {activeTab === 'audit' && (
            <div className="animate-in fade-in duration-300">
              <AuditLogs logs={auditLogs} />
            </div>
          )}

        </main>
      </div>

      {/* AI Risk Modal */}
      {selectedParcelForAi && (
        <AiRiskModal
          parcel={selectedParcelForAi}
          project={projects.find(p => p.id === selectedParcelForAi.projectId)}
          onClose={() => setSelectedParcelForAi(null)}
        />
      )}

      {/* Parcel Detail Modal */}
      {selectedParcelForDetail && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden text-white p-6 space-y-6">
            <div className="flex justify-between items-start border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs text-teal-400 font-mono">Survey No: {selectedParcelForDetail.surveyNumber}</span>
                <h3 className="text-xl font-bold mt-0.5">{selectedParcelForDetail.projectName}</h3>
                <p className="text-xs text-slate-400">Owner: {selectedParcelForDetail.ownerName} ({selectedParcelForDetail.ownerPhone})</p>
              </div>
              <button
                onClick={() => setSelectedParcelForDetail(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <span className="text-xs text-slate-400 block mb-1">Land Area</span>
                <span className="text-base font-bold text-white">{selectedParcelForDetail.areaAcres} Acres ({selectedParcelForDetail.landType})</span>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <span className="text-xs text-slate-400 block mb-1">Market Valuation</span>
                <span className="text-base font-bold text-emerald-400">₹{selectedParcelForDetail.calculatedCompensationINR.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider">Uploaded Legal & Revenue Documents</h4>
              <div className="space-y-2">
                {selectedParcelForDetail.documents.map((doc, i) => (
                  <div key={i} className="flex justify-between items-center bg-slate-800 p-3 rounded-xl border border-slate-700 text-xs">
                    <span className="font-semibold text-white">{doc.name}</span>
                    <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {selectedParcelForDetail.surveyReport && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider">Survey Inspection Findings</h4>
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-xs space-y-2">
                  <p><strong>Soil Type:</strong> {selectedParcelForDetail.surveyReport.soilType}</p>
                  <p><strong>Structures / Trees:</strong> {selectedParcelForDetail.surveyReport.structuresCount} structures, {selectedParcelForDetail.surveyReport.treesCount} trees</p>
                  <p><strong>Remarks:</strong> {selectedParcelForDetail.surveyReport.remarks}</p>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedParcelForDetail(null)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
