import React from 'react';
import { Search } from 'lucide-react';

export default function RoadTransparency() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-heading font-bold mb-4">Road Transparency Record</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">Search any road to view its budget, repair history, and contractor performance.</p>
      </div>

      <div className="max-w-3xl mx-auto relative mb-16">
        <input 
          type="text" 
          placeholder="Search any road name or area..." 
          className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-5 px-6 pl-14 text-lg focus:outline-none focus:border-orange-500 shadow-2xl"
        />
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <RoadCard name="MG Road, Ward 4" type="State Highway" date="Jan 2026" contractor="L&T Construction" score={8} />
        <RoadCard name="SG Highway" type="National Highway" date="Nov 2025" contractor="Dilip Buildcon" score={4} />
      </div>
    </div>
  );
}

function RoadCard({ name, type, date, contractor, score }) {
  return (
    <div className="glass-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-bold font-heading">{name}</h3>
          <span className="bg-slate-700 px-2 py-1 rounded text-xs font-medium">{type}</span>
        </div>
        <p className="text-slate-400 mb-6">Last repaired: <span className="text-white font-medium">{date}</span></p>
      </div>
      
      <div className="flex justify-between items-end border-t border-slate-700 pt-4">
        <div>
          <div className="text-sm text-slate-400">Contractor</div>
          <div className="font-semibold text-orange-400">{contractor}</div>
        </div>
        <div className="text-center">
          <div className={`text-3xl font-bold ${score > 5 ? 'text-emerald-400' : 'text-red-400'}`}>{score}/10</div>
          <div className="text-xs text-slate-400 uppercase">Condition</div>
        </div>
      </div>
    </div>
  );
}
