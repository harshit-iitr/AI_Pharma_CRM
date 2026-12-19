import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { Calendar as CalendarIcon, Settings, Menu as MenuIcon, Save } from "lucide-react";
import { toast } from "../utils/toast";

function CalendarPage() {
  const [calendarId, setCalendarId] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [tempId, setTempId] = useState("");

  useEffect(() => {
    // Load saved Google Calendar ID from localStorage
    const savedId = localStorage.getItem("googleCalendarId");
    if (savedId) {
      setCalendarId(savedId);
      setTempId(savedId);
    } else {
      setShowSettings(true);
    }
  }, []);

  const handleSaveSettings = () => {
    if (!tempId.trim()) {
      toast.error("Please enter a valid Google Calendar ID");
      return;
    }
    
    // Check if it's a full iframe code or just an ID
    let finalId = tempId;
    if (tempId.includes('src="')) {
      const match = tempId.match(/src="([^"]+)"/);
      if (match && match[1]) {
        const urlParams = new URLSearchParams(match[1].split('?')[1]);
        if (urlParams.has('src')) {
          finalId = urlParams.get('src');
        }
      }
    }

    localStorage.setItem("googleCalendarId", finalId);
    setCalendarId(finalId);
    setShowSettings(false);
    toast.success("Google Calendar connected successfully!");
  };

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative w-full overflow-hidden transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 w-full overflow-y-auto relative z-10 flex flex-col">
        {/* Top Header */}
        <div className="w-full bg-white dark:bg-[#0b0f19]/85 border-b border-slate-150 dark:border-slate-900/60 px-6 py-4 flex justify-between items-center z-20">
          <button
            onClick={() => window.dispatchEvent(new Event('sidebar-toggle-external'))}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-xl transition-all"
          >
            <MenuIcon size={20} />
          </button>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-50 dark:bg-blue-950/20 text-blue-600">
              <CalendarIcon size={18} />
            </span>
            Google Calendar
          </h1>
          <button
            onClick={() => {
              setTempId(calendarId);
              setShowSettings(!showSettings);
            }}
            className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all"
          >
            <Settings size={14} /> Calendar Settings
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 md:p-8 flex-1 w-full max-w-5xl mx-auto flex flex-col gap-6 mb-10">
          
          {/* Settings Panel */}
          {showSettings && (
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-blue-100 dark:border-blue-900/40 p-6 rounded-3xl shadow-sm animate-fade-in relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 dark:bg-blue-900/10 rounded-bl-full -z-10"></div>
              
              <h2 className="text-lg font-black text-slate-800 dark:text-white mb-2">Connect Google Calendar</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 font-medium">
                Enter your Google Calendar ID (usually your Gmail address) or paste the Embed Code. 
                <br/>
                <span className="text-amber-600 dark:text-amber-500 font-bold">Note:</span> Your Google Calendar must be set to "Public" in its sharing settings.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 items-end">
                <div className="flex-1 w-full">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Google Calendar ID / Email
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. yourname@gmail.com"
                    value={tempId}
                    onChange={(e) => setTempId(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm dark:text-white transition-all"
                  />
                </div>
                <button
                  onClick={handleSaveSettings}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-all whitespace-nowrap w-full sm:w-auto justify-center"
                >
                  <Save size={16} /> Save Settings
                </button>
              </div>
            </div>
          )}

          {/* Calendar Iframe Embed */}
          <div className="flex-1 w-full bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-2 rounded-3xl shadow-sm overflow-hidden flex flex-col min-h-[650px]">
            {calendarId ? (
              <iframe
                src={`https://calendar.google.com/calendar/embed?src=${encodeURIComponent(calendarId)}&wkst=1&bgcolor=%23ffffff&ctz=Asia%2FKolkata&showTitle=0&showNav=1&showDate=1&showPrint=0&showTabs=1&showCalendars=0&showTz=0`}
                style={{ border: 0, width: '100%', height: '100%', borderRadius: '1rem' }}
                frameBorder="0"
                scrolling="no"
                title="Google Calendar"
                className="flex-1 w-full h-full"
              ></iframe>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-4">
                  <CalendarIcon size={32} className="text-slate-300 dark:text-slate-700" />
                </div>
                <h3 className="text-lg font-black text-slate-700 dark:text-slate-200 mb-2">No Calendar Connected</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
                  Please enter your Google Calendar ID above to view your real Google Calendar events here.
                </p>
              </div>
            )}
          </div>
          
        </div>
      </main>
    </div>
  );
}

export default CalendarPage;
