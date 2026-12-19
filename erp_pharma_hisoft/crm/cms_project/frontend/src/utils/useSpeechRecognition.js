import { useState, useRef, useEffect, useCallback } from "react";

export default function useSpeechRecognition() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState(null);
  const [hasMicPermission, setHasMicPermission] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const recognitionRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const isSupported = typeof window !== "undefined" && 
    !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  // Request actual hardware microphone stream & permission
  const requestMicPermission = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setHasMicPermission(true);
        return stream;
      }
      return null;
    } catch (err) {
      console.warn("Microphone access error:", err);
      setHasMicPermission(false);
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setError("Microphone permission was denied in your browser settings. Please allow microphone access or use Quick Dictation presets.");
      } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
        setError("No microphone hardware found on this computer. Use Quick Dictation Presets or upload an audio voice note.");
      } else {
        setError(`Microphone error: ${err.message || err.name}`);
      }
      return null;
    }
  };

  const startListening = useCallback(async (onResultCallback = null, onEndCallback = null) => {
    setError(null);
    setTranscript("");
    setAudioBlob(null);
    audioChunksRef.current = [];

    // 1. Check Web Speech Recognition support first
    const SpeechRecognition = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRecognition) {
      setIsListening(false);
      setError("Web Speech API is not supported in this browser environment (Google Chrome or Microsoft Edge recommended). Please choose from the Pharma Voice Presets or upload an audio voice note.");
      return false;
    }

    try {
      // Stop previous instance if running
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }

      // Create a FRESH recognition instance
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-IN"; // English (India) - supports Indian accents and medical drug terms

      recognition.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      recognition.onresult = (event) => {
        let fullTranscript = "";
        for (let i = 0; i < event.results.length; i++) {
          fullTranscript += event.results[i][0].transcript + " ";
        }
        const clean = fullTranscript.trim();
        setTranscript(clean);
        if (onResultCallback) onResultCallback(clean);
      };

      recognition.onerror = (event) => {
        console.warn("Speech recognition event error:", event.error);
        if (event.error === "no-speech") {
          // Normal silence between sentences
          return;
        }
        setIsListening(false);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setError("Microphone permission was blocked in your browser. Click the Lock 🔒 or Permissions icon next to localhost:5175 in the address bar and change Microphone to 'Allow'.");
        } else if (event.error === "audio-capture") {
          setError("No microphone audio device found. Ensure a mic or headset is plugged into your PC, or use Voice Presets.");
        } else if (event.error === "network") {
          setError("Speech network connection issue. Check internet access or use Voice Presets.");
        } else {
          setError(`Speech recognition notice: ${event.error}. Use Voice Presets or audio upload.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (onEndCallback) onEndCallback();
      };

      recognition.start();
      recognitionRef.current = recognition;
      setIsListening(true);
      return true;
    } catch (e) {
      console.error("SpeechRecognition start failed:", e);
      setError("Speech recognition could not start: " + e.message);
      setIsListening(false);
      return false;
    }
  }, []);

  const stopListening = useCallback(() => {
    // Stop Web Speech
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }

    // Stop MediaRecorder
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }

    setIsListening(false);
  }, []);

  const toggleListening = useCallback(async (onResultCallback = null, onEndCallback = null) => {
    if (isListening) {
      stopListening();
    } else {
      await startListening(onResultCallback, onEndCallback);
    }
  }, [isListening, startListening, stopListening]);

  return {
    isListening,
    transcript,
    error,
    isSupported,
    hasMicPermission,
    audioBlob,
    startListening,
    stopListening,
    toggleListening,
    setTranscript,
    setError,
    requestMicPermission,
  };
}
