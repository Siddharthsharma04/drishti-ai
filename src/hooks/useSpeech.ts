import { useState, useCallback, useRef, useEffect } from 'react';

export const useSpeech = () => {
  const [announcement, setAnnouncement] = useState('Initializing Drishti');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [rate, setRate] = useState(1.0);
  const [volume, setVolume] = useState(1.0);

  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  const lastSpokenRef = useRef<string>('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!synth) return;

    const updateVoices = () => {
      const availableVoices = synth.getVoices();
      setVoices(availableVoices);
      
      // Prefer Google or Premium English voices
      const preferred = availableVoices.find(v => 
        (v.name.includes('Google') || v.name.includes('Premium')) && v.lang.startsWith('en')
      ) || availableVoices.find(v => v.lang.startsWith('en')) || availableVoices[0];
      
      setSelectedVoice(preferred);
    };

    updateVoices();
    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = updateVoices;
    }
  }, [synth]);

  const speak = useCallback((text: string, force = false) => {
    if (!synth || (!force && text === lastSpokenRef.current)) return;

    // Debounce to prevent rapid fire announcements
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = setTimeout(() => {
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      if (selectedVoice) utterance.voice = selectedVoice;
      utterance.rate = rate;
      utterance.pitch = 1.0;
      utterance.volume = volume;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      
      synth.speak(utterance);
      setAnnouncement(text);
      lastSpokenRef.current = text;
    }, force ? 0 : 500);
  }, [synth, selectedVoice, rate, volume]);

  const setLanguage = (langCode: string) => {
    const voice = voices.find(v => v.lang.startsWith(langCode));
    if (voice) setSelectedVoice(voice);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (synth) synth.cancel();
    };
  }, [synth]);

  return { 
    speak, 
    announcement, 
    isSpeaking, 
    voices, 
    selectedVoice, 
    setSelectedVoice,
    rate,
    setRate,
    volume,
    setVolume,
    setLanguage
  };
};
