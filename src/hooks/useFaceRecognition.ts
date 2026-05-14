import { useState, useEffect, useCallback, useRef } from 'react';
import * as faceapi from '@vladmandic/face-api';

export const useFaceRecognition = (
  videoRef: React.RefObject<HTMLVideoElement | null>,
  isActive: boolean,
  speak: (text: string) => void
) => {
  const [loading, setLoading] = useState(true);
  const [labeledDescriptors, setLabeledDescriptors] = useState<faceapi.LabeledFaceDescriptors[]>([]);
  const faceMatcher = useRef<faceapi.FaceMatcher | null>(null);

  useEffect(() => {
    const loadModels = async () => {
      try {
        const MODEL_URL = '/models';
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        ]);
        setLoading(false);
      } catch (err) {
        console.error('FaceAPI Model Loading Error:', err);
        setLoading(false);
      }
    };
    loadModels();
  }, []);

  // In a real app, you would load these from Firebase
  useEffect(() => {
    if (labeledDescriptors.length > 0) {
      faceMatcher.current = new faceapi.FaceMatcher(labeledDescriptors, 0.6);
    }
  }, [labeledDescriptors]);

  const recognizeFaces = useCallback(async () => {
    if (!videoRef.current || !isActive || loading || !faceMatcher.current) return;

    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptors();

    detections.forEach(detection => {
      const match = faceMatcher.current?.findBestMatch(detection.descriptor);
      if (match && match.label !== 'unknown') {
        speak(`${match.label} is in front of you.`);
      }
    });
  }, [videoRef, isActive, loading, speak]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && !loading) {
      interval = setInterval(recognizeFaces, 5000); // Check every 5 seconds
    }
    return () => clearInterval(interval);
  }, [isActive, loading, recognizeFaces]);

  return { loading, setLabeledDescriptors };
};
