import React from 'react';

export default function ComplaintTrack() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
      <h1 className="text-3xl font-heading font-bold mb-8">Track Complaint #RW-8492</h1>
      <div className="glass-card p-8">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Vertical Timeline */}
          <div className="flex-1 relative">
            <div className="absolute left-4 top-0 bottom-0 w-1 bg-slate-700"></div>
            <div className="space-y-8 relative">
              <TimelineItem status="Reported" date="Oct 12, 10:45 AM" active />
              <TimelineItem status="Verified" date="Oct 12, 14:20 PM" active />
              <TimelineItem status="Assigned" date="Oct 13, 09:15 AM" note="Assigned to L&T Maintenance Crew" active />
              <TimelineItem status="In Progress" date="Pending" />
              <TimelineItem status="Completed" date="Pending" />
            </div>
          </div>
          {/* Info Card */}
          <div className="flex-1 space-y-6">
            <div className="bg-slate-900 rounded-xl p-6 border border-slate-700">
               <h3 className="font-heading font-bold text-xl mb-4">Deep Pothole</h3>
               <div className="text-red-400 font-bold mb-2">SLA Breached - Escalated to City Engineer</div>
               <p className="text-slate-400 text-sm mb-4">SG Highway near Maninagar crossroads.</p>
               <button className="btn-secondary w-full flex justify-between">
                 <span>Upvote Issue</span> <span>▲ 42</span>
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ status, date, note, active }) {
  return (
    <div className="flex items-start gap-6 relative z-10">
      <div className={`w-9 h-9 rounded-full flex items-center justify-center border-4 border-slate-800 ${active ? 'bg-emerald-500' : 'bg-slate-700'}`}>
      </div>
      <div>
        <h4 className={`font-bold ${active ? 'text-white' : 'text-slate-500'}`}>{status}</h4>
        <p className="text-sm text-slate-400">{date}</p>
        {note && <p className="text-sm text-slate-300 mt-2 bg-slate-800 p-2 rounded">{note}</p>}
      </div>
    </div>
  );
}
