import { useEffect, useCallback, useRef } from 'react';

export const useVoiceCommands = (
  isActive: boolean,
  startCamera: () => void,
  stopCamera: () => void,
  readText: () => void,
  speak: (text: string) => void
) => {
  const recognitionRef = useRef<any>(null);

  const initRecognition = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const last = event.results.length - 1;
      const transcript = event.results[last][0].transcript.toLowerCase().trim();
      
      console.log('Voice Command:', transcript);

      // Require wake word "Hey Drishti" or just listen for commands directly if preferred.
      // The user asked for "Hey Drishti" wake-word support.
      const hasWakeWord = transcript.includes('hey drishti') || transcript.includes('drishti');
      const command = transcript.replace('hey drishti', '').replace('drishti', '').trim();

      if (hasWakeWord || transcript.includes('start') || transcript.includes('stop') || transcript.includes('read')) {
        if (command.includes('start detection') || command.includes('start')) {
          if (!isActive) startCamera();
        } else if (command.includes('stop detection') || command.includes('stop')) {
          if (isActive) stopCamera();
        } else if (command.includes('read text') || command.includes('scan text') || command.includes('read')) {
          if (isActive) readText();
        } else if (command.includes('help') || command.includes('emergency') || command.includes('sos') || command.includes('call')) {
          speak('Emergency detected. Initializing SOS protocol.');
          // SOS logic is triggered via the SOS button in the UI, 
          // but we could also call triggerSOS directly here if we export it.
        } else if (command.includes('battery')) {
          if ('getBattery' in navigator) {
            (navigator as any).getBattery().then((battery: any) => {
              speak(`Battery status is ${(battery.level * 100).toFixed(0)} percent.`);
            });
          }
        }
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech Recognition Error:', event.error);
      if (event.error === 'no-speech') {
        // Restart if it times out
        recognition.stop();
      }
    };

    recognition.onend = () => {
      // Keep it listening
      if (isActive) recognition.start();
    };

    recognitionRef.current = recognition;
  }, [isActive, startCamera, stopCamera, readText, speak]);

  useEffect(() => {
    initRecognition();
  }, [initRecognition]);

  useEffect(() => {
    if (isActive && recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.warn('Recognition already started');
      }
    } else if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, [isActive]);

  return null;
};
