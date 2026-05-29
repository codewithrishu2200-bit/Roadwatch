import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Outlet } from 'react-router-dom';
import { MapPin, Menu, Mic } from 'lucide-react';

import EmergencyAlert from './components/EmergencyAlert';
import Landing from './pages/Landing';
import ComplaintSubmit from './pages/ComplaintSubmit';
import ComplaintTrack from './pages/ComplaintTrack';
import MapHeatmap from './pages/MapHeatmap';
import RoadTransparency from './pages/RoadTransparency';
import ContractorAccountability from './pages/ContractorAccountability';
import CitizenDashboard from './pages/CitizenDashboard';
import AuthorityDashboard from './pages/AuthorityDashboard';
import AdminPanel from './pages/AdminPanel';

function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-600/20 group-hover:shadow-orange-500/40 transition-all">
              <MapPin className="text-white w-7 h-7" />
            </div>
            <span className="text-2xl font-heading font-extrabold tracking-tight">Road<span className="text-orange-500">Watch</span></span>
          </Link>
          <div className="hidden lg:flex items-center space-x-1">
            <NavLink to="/map">Map & Heatmap</NavLink>
            <NavLink to="/roads">Road Transparency</NavLink>
            <NavLink to="/contractors">Contractors</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <Link to="/report" className="ml-4 btn-primary text-sm py-2 px-5">Report Issue</Link>
          </div>
          <div className="lg:hidden text-slate-300">
            <Menu className="w-7 h-7" />
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, children }) {
  return (
    <Link to={to} className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors font-medium text-sm">
      {children}
    </Link>
  );
}

function VoiceReporterFloat() {
  return (
    <button className="fixed bottom-6 right-6 w-16 h-16 bg-orange-600 text-white rounded-full shadow-[0_0_30px_rgba(234,88,12,0.4)] flex items-center justify-center hover:bg-orange-500 hover:scale-110 transition-all z-50 group">
      <Mic className="w-8 h-8 group-hover:animate-pulse" />
      <span className="absolute -top-10 bg-slate-800 text-xs px-3 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Voice Report</span>
    </button>
  );
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col pt-12 sm:pt-0">
      <EmergencyAlert />
      <Navbar />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <footer className="bg-slate-950 border-t border-slate-800 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center sm:text-left grid grid-cols-1 sm:grid-cols-4 gap-8 text-sm text-slate-400">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
              <MapPin className="text-orange-500 w-5 h-5" />
              <span className="text-lg font-heading font-bold text-white tracking-tight">RoadWatch</span>
            </div>
            <p>Radical transparency for public infrastructure.</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-white font-semibold font-heading mb-2">Platform</h4>
            <Link to="/rti" className="hover:text-orange-400">RTI Generator</Link>
            <Link to="/open-data" className="hover:text-orange-400">Open Data Download</Link>
            <Link to="/directory" className="hover:text-orange-400">Authority Directory</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-white font-semibold font-heading mb-2">Legal</h4>
            <Link to="#" className="hover:text-orange-400">Privacy Policy</Link>
            <Link to="#" className="hover:text-orange-400">Terms of Service</Link>
          </div>
          <div>
            <h4 className="text-white font-semibold font-heading mb-2">Language</h4>
            <select className="bg-slate-900 border border-slate-700 text-white rounded p-2 w-full sm:w-auto">
              <option>English</option>
              <option>हिन्दी (Hindi)</option>
              <option>ગુજરાતી (Gujarati)</option>
            </select>
          </div>
        </div>
      </footer>
      <VoiceReporterFloat />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/report" element={<ComplaintSubmit />} />
          <Route path="/track/:id" element={<ComplaintTrack />} />
          <Route path="/map" element={<MapHeatmap />} />
          <Route path="/roads" element={<RoadTransparency />} />
          <Route path="/contractors" element={<ContractorAccountability />} />
          <Route path="/dashboard" element={<CitizenDashboard />} />
          <Route path="/authority" element={<AuthorityDashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
