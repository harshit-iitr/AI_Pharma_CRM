import React, { useState } from 'react';
import Modal from './Modal';
import { 
  Download, 
  Smartphone, 
  Apple, 
  Monitor, 
  CheckCircle2, 
  Share2, 
  PlusSquare, 
  Sparkles,
  Zap,
  ShieldCheck
} from 'lucide-react';

export default function InstallAppModal({ isOpen, onClose, deferredPrompt, onInstalled }) {
  const [activeTab, setActiveTab] = useState('android');
  const [installing, setInstalling] = useState(false);

  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  const handleNativeInstall = async () => {
    if (!deferredPrompt) return;
    setInstalling(true);
    try {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        if (onInstalled) onInstalled();
        onClose();
      }
    } catch (err) {
      console.warn('Install prompt error:', err);
    } finally {
      setInstalling(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Install HiSoft Sharing App" maxWidth="max-w-lg">
      <div className="space-y-4">
        
        {/* App Banner Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-700 text-white flex items-center space-x-3.5 shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30 text-white font-black text-xl shadow-xs">
            H
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-1.5">
              <h3 className="font-extrabold text-sm text-white tracking-tight truncate">
                HiSoft Unified Sharing
              </h3>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black text-[9px]">
                PWA
              </span>
            </div>
            <p className="text-[11px] text-sky-100 truncate mt-0.5">
              Train Seat Exchange &amp; Verified Room Sharing
            </p>
            <div className="flex items-center space-x-3 text-[10px] text-sky-200 mt-1 font-semibold">
              <span className="flex items-center space-x-1">
                <Zap className="w-3 h-3 text-amber-300" />
                <span>Zero Storage</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3 text-emerald-300" />
                <span>IRCTC Certified</span>
              </span>
            </div>
          </div>
        </div>

        {/* Instant Native Install Button if supported by browser */}
        {deferredPrompt && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-800 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Direct 1-Click Install Available on your device!</span>
            </div>
            <button
              type="button"
              onClick={handleNativeInstall}
              disabled={installing}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center space-x-2 transition shadow-xs cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{installing ? 'Opening App Prompt...' : 'Install HiSoft App Now'}</span>
            </button>
          </div>
        )}

        {/* Device Switcher Tabs */}
        <div>
          <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
            Installation Guide by Device
          </label>
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('android')}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition cursor-pointer ${
                activeTab === 'android' ? 'bg-white text-sky-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Android</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ios')}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition cursor-pointer ${
                activeTab === 'ios' ? 'bg-white text-sky-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Apple className="w-3.5 h-3.5" />
              <span>iPhone/iPad</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('desktop')}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition cursor-pointer ${
                activeTab === 'desktop' ? 'bg-white text-sky-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>PC / Mac</span>
            </button>
          </div>
        </div>

        {/* Step-by-Step Instructions based on Device */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 space-y-3">
          {activeTab === 'android' && (
            <div className="space-y-2.5">
              <div className="font-bold text-slate-900 flex items-center space-x-1.5">
                <Smartphone className="w-4 h-4 text-emerald-600" />
                <span>On Android (Chrome / Samsung Internet):</span>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-slate-600">
                <li>Tap the <strong>three dots menu (⋮)</strong> at the top-right corner of Chrome.</li>
                <li>Select <strong>&quot;Install app&quot;</strong> or <strong>&quot;Add to Home screen&quot;</strong>.</li>
                <li>Tap <strong>&quot;Install&quot;</strong> in the confirmation popup.</li>
              </ol>
              <p className="text-[11px] text-emerald-700 bg-emerald-50 p-2 rounded-xl font-medium">
                ✅ The app icon will appear directly on your phone home screen just like a Play Store app.
              </p>
            </div>
          )}

          {activeTab === 'ios' && (
            <div className="space-y-2.5">
              <div className="font-bold text-slate-900 flex items-center space-x-1.5">
                <Apple className="w-4 h-4 text-slate-900" />
                <span>On iPhone &amp; iPad (Safari Browser):</span>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-slate-600">
                <li>
                  Open this page in <strong>Safari</strong> and tap the <strong>Share button</strong>{' '}
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 font-bold">
                    <Share2 className="w-3 h-3 mr-1" /> Share
                  </span>{' '}
                  at the bottom bar.
                </li>
                <li>
                  Scroll down the share sheet and tap{' '}
                  <strong className="text-slate-900">&quot;Add to Home Screen&quot;</strong>{' '}
                  <PlusSquare className="w-3.5 h-3.5 inline mx-0.5 text-sky-600" />.
                </li>
                <li>Tap <strong>&quot;Add&quot;</strong> in the top-right corner.</li>
              </ol>
              <p className="text-[11px] text-sky-700 bg-sky-50 p-2 rounded-xl font-medium">
                ✅ HiSoft will launch in full-screen standalone mode without any browser URL bar.
              </p>
            </div>
          )}

          {activeTab === 'desktop' && (
            <div className="space-y-2.5">
              <div className="font-bold text-slate-900 flex items-center space-x-1.5">
                <Monitor className="w-4 h-4 text-blue-600" />
                <span>On Windows PC &amp; Mac (Chrome / Edge / Brave):</span>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-slate-600">
                <li>
                  Look at the right side of your browser <strong>Address bar (URL bar)</strong>.
                </li>
                <li>
                  Click the <strong>Install App icon (⊕ or 💻)</strong> next to the bookmark star.
                </li>
                <li>Click <strong>&quot;Install&quot;</strong> to open in a dedicated desktop window.</li>
              </ol>
              <p className="text-[11px] text-blue-700 bg-blue-50 p-2 rounded-xl font-medium">
                ✅ Creates a desktop shortcut and starts instantly with desktop notifications.
              </p>
            </div>
          )}
        </div>

        {/* Benefits Pill list */}
        <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 font-semibold pt-1">
          <div className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Works 100% Offline</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Instant Seat Match Alerts</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Fast 0.5s Loading</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>No Updates Required</span>
          </div>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-xs transition cursor-pointer"
        >
          Close
        </button>

      </div>
    </Modal>
  );
}
