import React, { useState } from 'react';
import { 
  Train, 
  MapPin, 
  Compass, 
  Search, 
  Sparkles, 
  Clock, 
  Info, 
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const POPULAR_TRAINS_RAKE = [
  {
    trainNumber: '12951',
    trainName: 'Mumbai Tejas Rajdhani Express',
    from: 'Mumbai Central (MMCT)',
    to: 'New Delhi (NDLS)',
    totalCoaches: 20,
    rakeComposition: [
      { coach: 'ENG', type: 'WAP-7 Electric Locomotive', cat: 'engine' },
      { coach: 'EOG1', type: 'End-on-Generation Power Car', cat: 'pwr' },
      { coach: 'B1', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B2', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B3', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B4', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B5', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B6', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'PC', type: 'Pantry Car (Catering)', cat: 'pantry' },
      { coach: 'A1', type: 'AC 2 Tier (2A)', cat: '2a' },
      { coach: 'A2', type: 'AC 2 Tier (2A)', cat: '2a' },
      { coach: 'A3', type: 'AC 2 Tier (2A)', cat: '2a' },
      { coach: 'H1', type: 'AC 1st Class (1A)', cat: '1a' },
      { coach: 'B7', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B8', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B9', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B10', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B11', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'EOG2', type: 'Luggage & Power Car', cat: 'pwr' }
    ]
  },
  {
    trainNumber: '22436',
    trainName: 'Vande Bharat Express',
    from: 'New Delhi (NDLS)',
    to: 'Varanasi Junction (BSB)',
    totalCoaches: 16,
    rakeComposition: [
      { coach: 'DTC', type: 'Driving Trailer Coach', cat: 'engine' },
      { coach: 'C1', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C2', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C3', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C4', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'E1', type: 'Executive Chair Car (EC)', cat: '1a' },
      { coach: 'E2', type: 'Executive Chair Car (EC)', cat: '1a' },
      { coach: 'C5', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C6', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C7', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C8', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C9', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C10', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'C11', type: 'AC Chair Car', cat: 'cc' },
      { coach: 'DTC2', type: 'Rear Driving Coach', cat: 'engine' }
    ]
  },
  {
    trainNumber: '12626',
    trainName: 'Kerala SF Express',
    from: 'New Delhi (NDLS)',
    to: 'Thiruvananthapuram (TVC)',
    totalCoaches: 24,
    rakeComposition: [
      { coach: 'ENG', type: 'Locomotive', cat: 'engine' },
      { coach: 'SLR1', type: 'Seating cum Luggage', cat: 'pwr' },
      { coach: 'GS1', type: 'General Unreserved', cat: 'gen' },
      { coach: 'GS2', type: 'General Unreserved', cat: 'gen' },
      { coach: 'S1', type: 'Sleeper Class (SL)', cat: 'sl' },
      { coach: 'S2', type: 'Sleeper Class (SL)', cat: 'sl' },
      { coach: 'S3', type: 'Sleeper Class (SL)', cat: 'sl' },
      { coach: 'S4', type: 'Sleeper Class (SL)', cat: 'sl' },
      { coach: 'S5', type: 'Sleeper Class (SL)', cat: 'sl' },
      { coach: 'S6', type: 'Sleeper Class (SL)', cat: 'sl' },
      { coach: 'PC', type: 'Pantry Car', cat: 'pantry' },
      { coach: 'B1', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B2', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'B3', type: 'AC 3 Tier (3A)', cat: '3a' },
      { coach: 'A1', type: 'AC 2 Tier (2A)', cat: '2a' },
      { coach: 'A2', type: 'AC 2 Tier (2A)', cat: '2a' },
      { coach: 'S7', type: 'Sleeper Class (SL)', cat: 'sl' },
      { coach: 'S8', type: 'Sleeper Class (SL)', cat: 'sl' },
      { coach: 'GS3', type: 'General Unreserved', cat: 'gen' },
      { coach: 'SLR2', type: 'Luggage Rake', cat: 'pwr' }
    ]
  }
];

export default function CoachPositionPage() {
  const [selectedTrain, setSelectedTrain] = useState(POPULAR_TRAINS_RAKE[0]);
  const [highlightCoach, setHighlightCoach] = useState('B2');
  const [searchNumber, setSearchNumber] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchNumber.trim()) return;
    const found = POPULAR_TRAINS_RAKE.find(t => 
      t.trainNumber.includes(searchNumber.trim()) || 
      t.trainName.toLowerCase().includes(searchNumber.toLowerCase())
    );
    if (found) {
      setSelectedTrain(found);
    } else {
      alert(`Showing composition for 12951 Mumbai Rajdhani (standard Indian Railways LHB rake).`);
    }
  };

  const selectedIndex = selectedTrain.rakeComposition.findIndex(c => c.coach.toLowerCase() === highlightCoach.toLowerCase());
  const positionZone = selectedIndex === -1 ? 'Middle' : selectedIndex < selectedTrain.rakeComposition.length / 3 ? 'Front of Platform (Near Engine)' : selectedIndex < (2 * selectedTrain.rakeComposition.length) / 3 ? 'Center of Platform (Near Escalator/Lift)' : 'Rear of Platform (Near Guard Brake)';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 p-8 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-sky-200 text-xs font-bold mb-4">
              <Compass className="w-4 h-4 text-sky-300" />
              <span>Real-Time Indian Railways Platform &amp; Coach Radar</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Train Coach Position &amp; Platform Locator
            </h1>
            <p className="mt-2 text-sm sm:text-base text-sky-100 leading-relaxed">
              Never run with heavy bags on the platform again! Know the exact sequence of coaches from engine to brake van, find where your coach (B1, B2, S3) will stop, and stand at the exact spot before train arrival.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/trains"
                className="px-5 py-3 rounded-2xl bg-white text-blue-900 hover:bg-sky-50 font-black text-xs shadow-lg flex items-center space-x-2 transition"
              >
                <Train className="w-4 h-4 text-blue-700" />
                <span>Seat &amp; Berth Exchange</span>
              </Link>
              <Link
                to="/pnr-status"
                className="px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition flex items-center space-x-2"
              >
                <span>Check PNR Status</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <Train className="w-96 h-96" />
          </div>
        </div>

        {/* Search & Coach Highlight Controls */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            
            <form onSubmit={handleSearch} className="md:col-span-6 flex space-x-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Enter train number (12951, 22436, 12626)..."
                  value={searchNumber}
                  onChange={(e) => setSearchNumber(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-sky-500"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl hisoft-btn-primary text-xs font-bold shrink-0 cursor-pointer"
              >
                Find Rake
              </button>
            </form>

            <div className="md:col-span-6 flex items-center justify-end space-x-2">
              <span className="text-xs font-bold text-slate-500">Your Coach:</span>
              <input
                type="text"
                value={highlightCoach}
                onChange={(e) => setHighlightCoach(e.target.value.toUpperCase())}
                placeholder="e.g. B2"
                className="w-20 px-3 py-2 rounded-xl border border-sky-400 bg-sky-50 dark:bg-sky-950/40 text-center font-black text-sm text-sky-800 dark:text-sky-300 uppercase outline-none"
              />
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-3 py-2 rounded-xl">
                Zone: {positionZone}
              </span>
            </div>

          </div>

          {/* Quick Popular Trains */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <span className="text-slate-400 font-bold">Popular Rakes:</span>
            {POPULAR_TRAINS_RAKE.map((train) => (
              <button
                key={train.trainNumber}
                type="button"
                onClick={() => { setSelectedTrain(train); setHighlightCoach('B2'); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                  selectedTrain.trainNumber === train.trainNumber
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {train.trainNumber} {train.trainName.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Train Rake Composition Visualizer (Horizontal Train Track) */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="text-xs uppercase font-black text-sky-600 tracking-wider">
                {selectedTrain.trainNumber} • {selectedTrain.from} ➔ {selectedTrain.to}
              </div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                {selectedTrain.trainName} (24-Coach LHB Rake)
              </h2>
            </div>
            <div className="text-xs font-mono text-slate-500">
              Direction of Travel: <span className="font-bold text-slate-900 dark:text-white">◀ Engine (Front) to Guard (Rear)</span>
            </div>
          </div>

          {/* Platform Graphic Track */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1">
              <span>◄ ENGINE END (Near Platform Exit A)</span>
              <span>GUARD / BRAKE END (Near Platform Exit B) ►</span>
            </div>

            {/* Coach Sequence Scrollable Row */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white overflow-x-auto pb-6 scrollbar-thin">
              <div className="flex items-center space-x-2 min-w-max">
                {selectedTrain.rakeComposition.map((coachItem, idx) => {
                  const isHighlighted = coachItem.coach.toLowerCase() === highlightCoach.toLowerCase();
                  
                  return (
                    <div
                      key={idx}
                      className={`relative flex flex-col items-center justify-center rounded-xl p-3 w-20 h-24 transition-all duration-200 shrink-0 ${
                        isHighlighted
                          ? 'bg-gradient-to-b from-sky-400 to-blue-600 text-white shadow-lg ring-4 ring-amber-400 scale-105 z-10'
                          : coachItem.cat === 'engine'
                          ? 'bg-rose-600 text-white'
                          : coachItem.cat === 'pantry'
                          ? 'bg-amber-600 text-white'
                          : coachItem.cat === '1a' || coachItem.cat === '2a'
                          ? 'bg-indigo-700 text-white'
                          : 'bg-slate-800 text-slate-200 border border-slate-700'
                      }`}
                    >
                      {/* Coach Pointer Pin if Selected */}
                      {isHighlighted && (
                        <div className="absolute -top-3 w-3 h-3 bg-amber-400 rotate-45 animate-bounce" />
                      )}

                      <span className="text-[10px] font-mono text-white/70 uppercase">#{idx + 1}</span>
                      <span className="text-base font-black tracking-tight">{coachItem.coach}</span>
                      <span className="text-[9px] text-center font-bold text-white/80 line-clamp-1 mt-1">
                        {coachItem.cat === '3a' ? '3rd AC' : coachItem.cat === '2a' ? '2nd AC' : coachItem.cat === '1a' ? '1st AC' : coachItem.cat === 'sl' ? 'Sleeper' : coachItem.cat === 'pantry' ? 'Pantry' : coachItem.coach}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Coach Detail Legend */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <div className="text-slate-400 text-[10px] uppercase font-bold">Your Coach</div>
              <div className="text-base font-black text-sky-600 dark:text-sky-400">Coach {highlightCoach}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Stops at: {positionZone}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <div className="text-slate-400 text-[10px] uppercase font-bold">Pantry Car (Food)</div>
              <div className="text-base font-black text-amber-600 dark:text-amber-400">Coach PC</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Near center of train</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <div className="text-slate-400 text-[10px] uppercase font-bold">Power Cars</div>
              <div className="text-base font-black text-slate-700 dark:text-slate-300">EOG 1 &amp; EOG 2</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Front &amp; Rear end</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <div className="text-slate-400 text-[10px] uppercase font-bold">Total Rake Length</div>
              <div className="text-base font-black text-emerald-600 dark:text-emerald-400">{selectedTrain.totalCoaches} Coaches</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Approx 600 meters</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
