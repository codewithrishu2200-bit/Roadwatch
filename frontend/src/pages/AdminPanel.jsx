import React from 'react';

export default function AdminPanel() {
  return (
    <div className="flex h-[calc(100vh-80px)] animate-fade-in">
      <div className="w-64 bg-slate-900 border-r border-slate-800 p-6">
        <h2 className="text-xl font-bold mb-8">Admin Control</h2>
        <ul className="space-y-4 text-slate-400">
          <li className="text-white font-medium">Analytics</li>
          <li>Roads Manager</li>
          <li>Contractors Manager</li>
          <li>Users Manager</li>
          <li>System Settings</li>
        </ul>
      </div>
      <div className="flex-1 p-12">
        <h1 className="text-3xl font-heading font-bold mb-8">City Analytics</h1>
        <div className="grid grid-cols-2 gap-8">
           <div className="glass-card h-64 flex items-center justify-center text-slate-500">[ Ward Radar Chart ]</div>
           <div className="glass-card h-64 flex items-center justify-center text-slate-500">[ Budget Waterfall Chart ]</div>
        </div>
      </div>
    </div>
  );
}
