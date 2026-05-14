import { useState, useCallback } from 'react';
import Tesseract from 'tesseract.js';

export const useOCR = (videoRef: React.RefObject<HTMLVideoElement | null>, speak: (text: string) => void) => {
  const [isReading, setIsReading] = useState(false);

  const readText = useCallback(async () => {
    if (!videoRef.current || isReading) return;

    setIsReading(true);
    speak('Scanning text. Please hold steady.');

    try {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/jpeg');

        const { data: { text } } = await Tesseract.recognize(imageData, 'eng', {
          logger: m => console.log(m)
        });

        if (text.trim().length > 0) {
          speak(`The text reads: ${text}`);
        } else {
          speak('No clear text detected. Please try again or move closer.');
        }
      }
    } catch (err) {
      console.error('OCR Error:', err);
      speak('Failed to read text. An error occurred.');
    } finally {
      setIsReading(false);
    }
  }, [videoRef, speak, isReading]);

  return { readText, isReading };
};
