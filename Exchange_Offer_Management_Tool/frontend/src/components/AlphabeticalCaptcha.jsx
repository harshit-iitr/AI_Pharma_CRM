import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Volume2, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

// Generates an unambiguous alphabetical/alphanumeric sequence (excluding confusing 0/O, 1/l/I)
function generateCaptchaCode(length = 5) {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function AlphabeticalCaptcha({ onValidate, isError, errorMessage }) {
  const [captchaCode, setCaptchaCode] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isRotating, setIsRotating] = useState(false);
  const canvasRef = useRef(null);

  const drawCaptcha = (code) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // 1. Background gradient (Light Sky Blue aesthetic)
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#f0f9ff');
    gradient.addColorStop(0.5, '#e0f2fe');
    gradient.addColorStop(1, '#bae6fd');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Anti-bot Noise Lines
    const lineColors = ['#93c5fd', '#60a5fa', '#38bdf8', '#cbd5e1'];
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = lineColors[i % lineColors.length];
      ctx.lineWidth = 1 + Math.random() * 1.5;
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.bezierCurveTo(
        Math.random() * width, Math.random() * height,
        Math.random() * width, Math.random() * height,
        Math.random() * width, Math.random() * height
      );
      ctx.stroke();
    }

    // 3. Noise Dots
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = lineColors[Math.floor(Math.random() * lineColors.length)];
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Render Characters with random tilt and contrasting colors
    const charColors = ['#123B66', '#1E40AF', '#0369A1', '#0F766E', '#1D4ED8'];
    const charSpacing = width / (code.length + 1);

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    for (let i = 0; i < code.length; i++) {
      const char = code[i];
      const x = charSpacing * (i + 1);
      const y = height / 2 + (Math.random() * 6 - 3);
      const angle = (Math.random() * 40 - 20) * (Math.PI / 180); // -20deg to +20deg tilt
      const fontSize = Math.floor(Math.random() * 5) + 20; // 20px - 24px

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.font = `bold ${fontSize}px "Courier New", Courier, monospace`;
      ctx.fillStyle = charColors[Math.floor(Math.random() * charColors.length)];
      ctx.fillText(char, 0, 0);
      ctx.restore();
    }
  };

  const refreshCaptcha = () => {
    setIsRotating(true);
    const newCode = generateCaptchaCode(5);
    setCaptchaCode(newCode);
    setUserInput('');
    if (onValidate) onValidate('', newCode);
    setTimeout(() => {
      drawCaptcha(newCode);
      setIsRotating(false);
    }, 50);
  };

  useEffect(() => {
    refreshCaptcha();
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setUserInput(val);
    if (onValidate) {
      onValidate(val, captchaCode);
    }
  };

  // Text-to-speech for accessibility (reads letters out loud)
  const speakCaptcha = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const spaced = captchaCode.split('').join(' ');
      const utterance = new SpeechSynthesisUtterance(`Security code is: ${spaced}`);
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const isMatched = userInput.trim() === captchaCode && userInput.length > 0;

  return (
    <div className="space-y-2 select-none">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Security Code (CAPTCHA) *</span>
        </label>
        <span className="text-[10px] text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
          Case-sensitive
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        
        {/* Canvas Display */}
        <div className="relative rounded-xl overflow-hidden border border-sky-200 shadow-inner bg-sky-50 flex items-center shrink-0">
          <canvas
            ref={canvasRef}
            width={160}
            height={44}
            className="block"
            title="Alphabetical CAPTCHA code"
          />
        </div>

        {/* Action Controls: Refresh & Audio */}
        <div className="flex items-center space-x-1 shrink-0">
          <button
            type="button"
            onClick={refreshCaptcha}
            className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-300 bg-white hover:bg-slate-50 text-slate-600 hover:text-blue-600 transition shadow-xs cursor-pointer"
            title="Change / Reload CAPTCHA code"
          >
            <RefreshCw className={`w-4 h-4 ${isRotating ? 'animate-spin' : ''}`} />
          </button>
          <button
            type="button"
            onClick={speakCaptcha}
            className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-300 bg-white hover:bg-slate-50 text-slate-600 hover:text-blue-600 transition shadow-xs cursor-pointer"
            title="Read CAPTCHA code aloud"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* Input Box */}
        <div className="relative flex-1">
          <input
            type="text"
            required
            maxLength={6}
            placeholder="Enter letters shown (case-sensitive)"
            value={userInput}
            onChange={handleInputChange}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold tracking-widest outline-none transition ${
              isMatched
                ? 'border-emerald-500 bg-emerald-50/40 text-emerald-900 focus:ring-2 focus:ring-emerald-200'
                : isError
                ? 'border-rose-400 bg-rose-50/40 text-rose-900 focus:ring-2 focus:ring-rose-200'
                : 'border-slate-200 bg-slate-50/40 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
            }`}
          />
          {isMatched && (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 absolute right-3 top-3" />
          )}
        </div>

      </div>

      {isError && (
        <div className="flex items-center space-x-1.5 text-xs text-rose-600 font-semibold mt-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMessage || 'Incorrect security code. Please type the characters shown in the box.'}</span>
        </div>
      )}
    </div>
  );
}
