import React, { useState } from 'react';
import { MapPin, Mic, Image as ImageIcon, AlertTriangle, CheckCircle, UploadCloud } from 'lucide-react';

export default function ComplaintSubmit() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState('');
  const [severity, setSeverity] = useState('moderate');
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [duplicateWarning, setDuplicateWarning] = useState(false);

  const categories = [
    { id: 'pothole', name: 'Pothole', icon: '🕳️' },
    { id: 'waterlogging', name: 'Waterlogging', icon: '🌊' },
    { id: 'broken_divider', name: 'Broken Divider', icon: '🚧' },
    { id: 'missing_manhole', name: 'Missing Manhole', icon: '⚠️' },
    { id: 'road_crack', name: 'Road Crack', icon: '⚡' },
    { id: 'illegal_digging', name: 'Illegal Digging', icon: '⛏️' },
    { id: 'faded_markings', name: 'Faded Markings', icon: '🛣️' },
    { id: 'streetlight_failure', name: 'Streetlight', icon: '💡' },
  ];

  const handleMicClick = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTranscript("Listening... (Simulating Whisper API transcript: 'There is a massive pothole in the middle of the road here.')");
    }
  };

  const handleImageUpload = () => {
    // MOCK duplicate check
    setTimeout(() => {
      setDuplicateWarning(true);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold mb-2">Report an Issue</h1>
        <p className="text-slate-400">Your report helps hold authorities accountable.</p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 w-full h-1 bg-slate-800 -z-10 -translate-y-1/2"></div>
        {[1, 2, 3, 4].map((num) => (
          <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= num ? 'bg-orange-600 text-white' : 'bg-slate-800 text-slate-500 border-2 border-slate-700'}`}>
            {step > num ? <CheckCircle className="w-5 h-5" /> : num}
          </div>
        ))}
      </div>

      <div className="glass-card p-6 md:p-8">
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
              <MapPin className="text-orange-500" /> Step 1: Location
            </h2>
            <div className="h-64 md:h-96 bg-slate-900 rounded-xl border border-slate-700 flex items-center justify-center text-slate-500 relative overflow-hidden">
               {/* Mock Mapbox */}
               <div className="absolute inset-0 opacity-30 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/72.8777,19.0760,12,0/800x600?access_token=MOCK')] bg-cover bg-center"></div>
               <div className="z-10 flex flex-col items-center">
                 <MapPin className="w-12 h-12 text-red-500 mb-2 drop-shadow-xl" />
                 <span className="bg-slate-800/80 px-4 py-2 rounded-lg backdrop-blur text-white text-sm font-medium">Drag map to pin location</span>
               </div>
            </div>
            <div className="flex gap-4">
              <button className="btn-secondary w-full">Locate Me (GPS)</button>
              <input type="text" placeholder="Or search address..." className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 focus:outline-none focus:border-orange-500" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
              <AlertTriangle className="text-orange-500" /> Step 2: Issue Details
            </h2>
            
            <div>
              <label className="block text-slate-300 font-medium mb-4">Select Category</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${category === cat.id ? 'bg-orange-600/20 border-orange-500' : 'bg-slate-800 border-slate-700 hover:border-slate-500'}`}
                  >
                    <span className="text-3xl">{cat.icon}</span>
                    <span className="text-sm font-medium">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-4">Severity</label>
              <input 
                type="range" min="1" max="4" 
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                onChange={(e) => {
                  const vals = ['minor', 'moderate', 'dangerous', 'critical'];
                  setSeverity(vals[e.target.value - 1]);
                }}
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium uppercase tracking-wider">
                <span>Minor</span><span>Moderate</span><span>Dangerous</span><span className="text-red-400">Critical</span>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-4">Description (Voice Supported)</label>
              <div className="relative">
                <textarea 
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 min-h-[120px] focus:outline-none focus:border-orange-500 text-white placeholder-slate-500"
                  placeholder="Describe the issue in detail..."
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                ></textarea>
                <button 
                  onClick={handleMicClick}
                  className={`absolute bottom-4 right-4 p-3 rounded-full shadow-lg transition-all ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-slate-700 hover:bg-slate-600'}`}
                >
                  <Mic className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
              <ImageIcon className="text-orange-500" /> Step 3: Media Upload
            </h2>

            {duplicateWarning && (
              <div className="bg-orange-500/10 border border-orange-500/50 rounded-lg p-4 flex items-start gap-4">
                <AlertTriangle className="text-orange-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-orange-400">Potential Duplicate Found</h4>
                  <p className="text-sm text-slate-300 mt-1 mb-3">Our AI detected a similar pothole reported 20m from here.</p>
                  <button className="bg-orange-600/20 text-orange-400 text-sm font-semibold px-4 py-2 rounded hover:bg-orange-600/30 transition-colors">
                    View Existing Complaint & Upvote
                  </button>
                </div>
              </div>
            )}

            <div 
              className="border-2 border-dashed border-slate-600 rounded-2xl p-12 text-center hover:border-orange-500 transition-colors cursor-pointer bg-slate-900/50"
              onClick={handleImageUpload}
            >
              <UploadCloud className="w-12 h-12 mx-auto text-slate-400 mb-4" />
              <p className="text-lg font-medium text-white mb-1">Drag & drop photos/videos here</p>
              <p className="text-sm text-slate-400">or click to browse (up to 5 photos, 1 video)</p>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-2xl font-heading font-bold flex items-center gap-2 mb-6">
              <CheckCircle className="text-emerald-500" /> Step 4: Review
            </h2>
            <div className="bg-slate-900 rounded-xl p-6 border border-slate-700">
               <div className="grid grid-cols-2 gap-y-4 text-sm">
                 <div className="text-slate-400">Location</div>
                 <div className="font-medium text-right">SG Highway, Maninagar</div>
                 
                 <div className="text-slate-400">Category</div>
                 <div className="font-medium text-right capitalize">{category || 'Pothole'}</div>
                 
                 <div className="text-slate-400">Severity</div>
                 <div className="text-right">
                   <span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded font-bold uppercase text-xs">{severity}</span>
                 </div>

                 <div className="text-slate-400 col-span-2 mt-4">Description</div>
                 <div className="col-span-2 text-slate-200 bg-slate-800 p-3 rounded">{transcript || 'N/A'}</div>
               </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-slate-700 flex justify-between">
          <button 
            onClick={() => setStep(s => Math.max(1, s - 1))}
            className={`btn-secondary ${step === 1 ? 'invisible' : ''}`}
          >
            Back
          </button>
          
          {step < 4 ? (
            <button 
              onClick={() => setStep(s => Math.min(4, s + 1))}
              className="btn-primary"
            >
              Next Step
            </button>
          ) : (
             <button className="btn-primary flex items-center gap-2 px-10">
               <CheckCircle className="w-5 h-5" /> Submit Report
             </button>
          )}
        </div>

      </div>
    </div>
  );
}
