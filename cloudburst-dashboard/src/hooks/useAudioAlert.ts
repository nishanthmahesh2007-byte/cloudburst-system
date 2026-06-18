import { useCallback, useRef } from 'react';

export const useAudioAlert = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);

  const initAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
  };

  const playSiren = useCallback(() => {
    initAudioContext();
    const ctx = audioContextRef.current;
    if (!ctx) return;

    // Stop existing if any
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current.disconnect();
    }

    // Create an aggressive buzzer/siren sound
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(400, ctx.currentTime);
    
    // Siren frequency sweep (wailing effect)
    oscillator.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.5);
    oscillator.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 1.0);
    
    // Loop the wail effect by scheduling repeated frequency sweeps
    // For simplicity, we just let it buzz loudly
    oscillator.type = 'square';
    oscillator.frequency.value = 600;

    // Fast modulation for alarm effect
    setInterval(() => {
      if (ctx.state !== 'running') return;
      oscillator.frequency.setValueAtTime(700, ctx.currentTime);
      oscillator.frequency.setValueAtTime(500, ctx.currentTime + 0.25);
    }, 500);

    // Volume control
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.1);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start();
    oscillatorRef.current = oscillator;
  }, []);

  const playVoice = useCallback((message: string = 'Emergency! Cloudburst warning in Mandya District.') => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Clear queue
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.rate = 0.9;
      utterance.pitch = 1.2;
      utterance.volume = 1;
      
      // Try to use a female voice or emergency sounding voice if available
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en-GB') || v.lang.includes('en'));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const stopAll = useCallback(() => {
    // Stop Siren
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
      } catch (e) {}
      oscillatorRef.current = null;
    }
    // Stop Voice
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  return { playSiren, playVoice, stopAll };
};
