import React from 'react';
import { Layers, Filter } from 'lucide-react';

export default function MapHeatmap() {
  return (
    <div className="flex h-[calc(100vh-80px)] animate-fade-in relative">
      {/* Sidebar */}
      <div className="w-80 bg-slate-900 border-r border-slate-800 p-6 flex flex-col gap-6 z-10 overflow-y-auto">
        <h2 className="text-2xl font-heading font-bold">City Map</h2>
        
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Layers</h3>
          <LayerToggle color="bg-red-500" label="Potholes" active />
          <LayerToggle color="bg-blue-500" label="Waterlogging" active />
          <LayerToggle color="bg-purple-500" label="Black Spots" />
          <LayerToggle color="bg-orange-500" label="Ongoing Repairs" />
        </div>

        <div className="mt-4 pt-6 border-t border-slate-800">
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Filters</h3>
           <select className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white mb-3">
             <option>All Wards</option>
             <option>Ward 4</option>
           </select>
           <select className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white">
             <option>Last 30 Days</option>
             <option>This Year</option>
           </select>
        </div>
      </div>
      
      {/* Map Area */}
      <div className="flex-1 relative bg-slate-950 flex items-center justify-center">
        <div className="absolute inset-0 opacity-40 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/72.8777,19.0760,12,0/1200x800?access_token=MOCK')] bg-cover bg-center"></div>
        <div className="relative z-10 text-slate-500 font-medium">Interactive Mapbox GL Component Rendered Here</div>
      </div>
    </div>
  );
}

function LayerToggle({ color, label, active }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${active ? color + ' border-transparent' : 'bg-transparent border-slate-600 group-hover:border-slate-400'}`}>
        {active && <span className="text-white text-xs">✓</span>}
      </div>
      <span className={active ? 'text-white' : 'text-slate-400'}>{label}</span>
    </label>
  );
}
