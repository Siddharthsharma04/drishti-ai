import { useState, useEffect, useRef, useCallback } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';

// Estimated real-world widths of common objects (in meters)
const OBJECT_WIDTHS: Record<string, number> = {
  person: 0.5,
  chair: 0.5,
  table: 1.0,
  laptop: 0.35,
  'cell phone': 0.08,
  bottle: 0.1,
  cup: 0.1,
  backpack: 0.4,
  car: 1.8,
  dog: 0.3,
  tv: 1.0,
  door: 0.9,
  stairs: 1.0,
};

const DEFAULT_WIDTH = 0.4;
const FOCAL_LENGTH = 600; // Adjusted for typical mobile camera

interface Detection {
  class: string;
  score: number;
  bbox: [number, number, number, number];
  distance: number;
  position: 'left' | 'center' | 'right';
}

export const useVisionAI = (
  videoRef: React.RefObject<HTMLVideoElement | null>,
  isActive: boolean,
  speak: (text: string) => void
) => {
  const [model, setModel] = useState<cocoSsd.ObjectDetection | null>(null);
  const [loading, setLoading] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const lastAnnouncementRef = useRef<number>(0);

  // Initialize TFJS and Load Model
  useEffect(() => {
    const initModel = async () => {
      try {
        await tf.ready();
        const loadedModel = await cocoSsd.load({ base: 'lite_mobilenet_v2' });
        setModel(loadedModel);
        setLoading(false);
      } catch (err) {
        console.error('Failed to load vision model:', err);
        setLoading(false);
      }
    };
    initModel();
  }, []);

  const getPosition = (x: number, width: number, canvasWidth: number): 'left' | 'center' | 'right' => {
    const centerX = x + width / 2;
    const third = canvasWidth / 3;
    if (centerX < third) return 'left';
    if (centerX > third * 2) return 'right';
    return 'center';
  };

  const detect = useCallback(async () => {
    if (!model || !isActive || !videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (video.readyState === 4 && ctx) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const predictions = await model.detect(video, 5, 0.5);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const detections: Detection[] = predictions.map(p => {
        const [x, y, w, h] = p.bbox;
        const distance = ((OBJECT_WIDTHS[p.class] || DEFAULT_WIDTH) * FOCAL_LENGTH) / w;
        return {
          ...p,
          bbox: [x, y, w, h],
          distance,
          position: getPosition(x, w, canvas.width)
        };
      }).sort((a, b) => a.distance - b.distance);

      // Draw Detections
      detections.forEach(det => {
        const [x, y, w, h] = det.bbox;
        // Mirror X for visualization
        const mirroredX = canvas.width - x - w;

        ctx.strokeStyle = det.distance < 1.5 ? '#ef4444' : '#2563eb';
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        ctx.strokeRect(mirroredX, y, w, h);

        ctx.fillStyle = det.distance < 1.5 ? '#ef4444' : '#2563eb';
        ctx.font = 'bold 24px Inter';
        const label = `${det.class.toUpperCase()} (${det.distance.toFixed(1)}m)`;
        ctx.fillText(label, mirroredX, y > 30 ? y - 10 : 30);
      });

      // Spatial Voice Guidance & Navigation
      const now = Date.now();
      if (now - lastAnnouncementRef.current > 3000) {
        if (detections.length > 0) {
          const top = detections[0];
          const position = top.position === 'center' ? 'directly in front' : `on your ${top.position}`;
          
          // Format distance string
          let distanceStr = '';
          if (top.distance < 1) {
            const cm = Math.round(top.distance * 100);
            distanceStr = `${cm} centimeters`;
          } else {
            distanceStr = `${top.distance.toFixed(1)} meters`;
          }

          if (top.distance < 0.8) {
            speak(`Stop! ${top.class} is very close, just ${distanceStr} away.`);
          } else {
            speak(`${top.class} detected ${position}, approximately ${distanceStr} away.`);
          }
        } else {
          speak('Path clear ahead.');
        }
        lastAnnouncementRef.current = now;
      }
    }

    animationFrameId.current = requestAnimationFrame(detect);
  }, [model, isActive, videoRef, speak]);

  useEffect(() => {
    if (isActive && model) {
      detect();
    }
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isActive, model, detect]);

  return { loading, canvasRef };
};
