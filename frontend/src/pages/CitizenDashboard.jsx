import React from 'react';

export default function CitizenDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <h1 className="text-4xl font-heading font-bold mb-8">My Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="glass-card p-6 border-orange-500/30">
          <h3 className="text-slate-400 font-medium">Reputation Points</h3>
          <div className="text-4xl font-bold text-orange-500 mt-2">1,450</div>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-slate-400 font-medium">Badges Earned</h3>
          <div className="text-4xl font-bold mt-2">3</div>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-slate-400 font-medium">Reports Submitted</h3>
          <div className="text-4xl font-bold mt-2">12</div>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-slate-400 font-medium">Reports Resolved</h3>
          <div className="text-4xl font-bold text-emerald-400 mt-2">8</div>
        </div>
      </div>
      <div className="glass-card p-8 text-center text-slate-400">
        [ Dashboard Tabs: My Complaints | My Rewards | Leaderboard | Community ]
      </div>
    </div>
  );
}
