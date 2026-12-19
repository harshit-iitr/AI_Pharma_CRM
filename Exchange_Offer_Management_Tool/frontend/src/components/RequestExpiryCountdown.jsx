import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';

export default function RequestExpiryCountdown({
  initialSeconds = 1795, // ~30 minutes
  requestId,
  onExpire,
  compact = false
}) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsExpired(true);
      if (requestId) {
        api.post(`/train-exchange-requests/${requestId}/expire`).catch(() => {});
      }
      if (onExpire) onExpire();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, requestId]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  if (isExpired) {
    return (
      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-black uppercase">
        <AlertTriangle className="w-3 h-3 text-rose-600" />
        <span>Request Expired</span>
      </span>
    );
  }

  if (compact) {
    return (
      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-black">
        <Clock className="w-3 h-3 text-amber-600 animate-pulse" />
        <span>Expires: {formattedTime}</span>
      </span>
    );
  }

  const progressPercent = Math.max(0, Math.min(100, (timeLeft / initialSeconds) * 100));

  return (
    <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 space-y-1">
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-bold text-amber-900 flex items-center space-x-1">
          <Clock className="w-3 h-3 text-amber-600 animate-pulse" />
          <span>Point 10 &amp; 60 • 30-Min Request Lock Window</span>
        </span>
        <span className="font-mono font-black text-amber-900">{formattedTime}</span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-amber-200/60 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-1000"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}
