import React from 'react';

export default function ContractorAccountability() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <h1 className="text-4xl font-heading font-bold mb-8">Contractor Leaderboard</h1>
      
      <div className="flex gap-4 border-b border-slate-700 mb-8 pb-4">
        <button className="text-orange-500 font-bold border-b-2 border-orange-500 pb-2">Best Performers</button>
        <button className="text-slate-400 font-medium pb-2 hover:text-slate-300">Worst Performers</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ContractorCard name="L&T Construction" tier="Excellent" rating="4.8" built={120} failed={2} color="emerald" />
        <ContractorCard name="J Kumar Infra" tier="Good" rating="4.1" built={45} failed={4} color="teal" />
        <ContractorCard name="Shady Builders Co" tier="Blacklisted" rating="1.2" built={15} failed={12} color="red" flagged />
      </div>
    </div>
  );
}

function ContractorCard({ name, tier, rating, built, failed, color, flagged }) {
  const colorMap = {
    'emerald': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'teal': 'text-teal-400 bg-teal-400/10 border-teal-400/20',
    'red': 'text-red-400 bg-red-400/10 border-red-500',
  };

  return (
    <div className={`glass-card p-6 ${flagged ? 'border-red-500 shadow-red-900/20' : ''}`}>
      {flagged && <div className="text-red-500 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1">⚠️ Corruption Risk Flagged</div>}
      <h3 className="text-xl font-bold font-heading mb-2">{name}</h3>
      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${colorMap[color]}`}>{tier}</span>
      
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-700 text-center">
        <div>
          <div className="text-2xl font-bold">{rating}</div>
          <div className="text-xs text-slate-400 uppercase">Rating</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{built}</div>
          <div className="text-xs text-slate-400 uppercase">Roads</div>
        </div>
        <div>
          <div className={`text-2xl font-bold ${failed > 5 ? 'text-red-400' : ''}`}>{failed}</div>
          <div className="text-xs text-slate-400 uppercase">Failed</div>
        </div>
      </div>
    </div>
  );
}
