import React from 'react';

export default function AuthorityDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <h1 className="text-4xl font-heading font-bold mb-8 text-blue-400">Authority Panel</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="glass-card p-6">
          <h3 className="text-slate-400 font-medium">Open Complaints</h3>
          <div className="text-4xl font-bold mt-2">42</div>
        </div>
        <div className="glass-card p-6 border-red-500/50">
          <h3 className="text-slate-400 font-medium">SLA Breached</h3>
          <div className="text-4xl font-bold text-red-500 mt-2">3</div>
        </div>
      </div>
      <div className="glass-card p-8 text-center text-slate-400">
        [ Interactive Complaint Queue | Assign Contractor Modal | Budget Overview ]
      </div>
    </div>
  );
}
