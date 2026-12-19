/**
 * HiSoft Indian Railways Chime & Voice Announcement Engine
 * Synthesizes the iconic Indian Railways tubular station chime using Web Audio API (100% offline, zero latency).
 * Followed by text-to-speech announcement in clear Hindi / Indian English.
 */

export function playStationChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    // Iconic 3-note Railway Station Bell Chime: G4 (392Hz), B4 (493.88Hz), D5 (587.33Hz)
    const notes = [
      { freq: 392.00, time: 0.00, duration: 0.55 },
      { freq: 493.88, time: 0.28, duration: 0.60 },
      { freq: 587.33, time: 0.58, duration: 1.10 }
    ];

    notes.forEach(({ freq, time, duration }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + time);

      // Soft tubular chime envelope
      gain.gain.setValueAtTime(0.001, ctx.currentTime + time);
      gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + time + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + time);
      osc.stop(ctx.currentTime + time + duration);
    });

    // Close context after completion
    setTimeout(() => {
      if (ctx.state !== 'closed') ctx.close().catch(() => {});
    }, 2000);
  } catch (err) {
    console.warn('AudioContext chime notice:', err);
  }
}

export function playTrainSeatAnnouncement(trainNumber = '12951', berth = 'Lower') {
  playStationChime();

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();

    // Small delay so chime finishes first
    setTimeout(() => {
      const text = `Attention passengers. A confirmed ${berth} berth is ready to swap on Train ${trainNumber}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.05;

      // Try Indian English voice if present
      const voices = window.speechSynthesis.getVoices();
      const indianVoice = voices.find(v => v.lang.includes('IN') || v.name.includes('India'));
      if (indianVoice) {
        utterance.voice = indianVoice;
      }

      window.speechSynthesis.speak(utterance);
    }, 1100);
  }
}
