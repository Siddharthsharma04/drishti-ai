'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  CameraOff, 
  Volume2, 
  Shield, 
  Activity, 
  Info, 
  AlertTriangle,
  Settings,
  Type,
  ChevronRight
} from 'lucide-react';
import { useCamera } from '@/hooks/useCamera';
import { useVisionAI } from '@/hooks/useVisionAI';
import { useSpeech } from '@/hooks/useSpeech';
import { useOCR } from '@/hooks/useOCR';
import { useVoiceCommands } from '@/hooks/useVoiceCommands';
import { useFaceRecognition } from '@/hooks/useFaceRecognition';
import { triggerSOS } from '@/lib/emergency';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const { videoRef, isActive, error, startCamera, stopCamera } = useCamera();
  const { 
    speak, 
    announcement, 
    isSpeaking, 
    rate, 
    setRate, 
    volume, 
    setVolume,
    voices,
    selectedVoice,
    setSelectedVoice
  } = useSpeech();
  
  const { loading: visionLoading, canvasRef } = useVisionAI(videoRef, isActive, speak);
  const { readText, isReading } = useOCR(videoRef, speak);
  const { loading: faceLoading } = useFaceRecognition(videoRef, isActive, speak);
  const [showSettings, setShowSettings] = useState(false);

  useVoiceCommands(isActive, startCamera, stopCamera, readText, speak);

  useEffect(() => {
    // Initial greeting
    const timer = setTimeout(() => {
      speak('Drishti Dashboard Active. Voice guidance is enabled.');
    }, 1000);
    return () => clearTimeout(timer);
  }, [speak]);

  const toggleSystem = () => {
    if (isActive) {
      stopCamera();
      speak('Drishti Standby', true);
    } else {
      startCamera();
      speak('Drishti Active', true);
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-50 text-slate-900 noise">
      {/* Background Soft Gradients */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-100 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-50 blur-[120px]" />
      </div>

      <main className="relative z-10 h-full w-full flex flex-col items-center p-6 md:p-12">
        {/* Header */}
        <header className="w-full flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200"
            >
              <Shield className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </motion.div>
            <h1 className="text-xl md:text-2xl font-black tracking-tighter text-slate-900 uppercase">Drishti AI</h1>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="p-3 rounded-xl bg-white border border-slate-100 shadow-sm text-slate-500 hover:text-blue-600 transition-all active:scale-95"
            >
              <Settings className="w-5 h-5" />
            </button>
            <div className={cn(
              "px-4 py-2 rounded-xl text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2",
              isActive ? "bg-blue-50 text-blue-600 border border-blue-100" : "bg-slate-100 text-slate-400 border border-slate-200"
            )}>
              <div className={cn("w-1.5 h-1.5 rounded-full", isActive ? "bg-blue-600 animate-pulse" : "bg-slate-300")} />
              {isActive ? 'Live' : 'Standby'}
            </div>
          </div>
        </header>

        {/* Announcement Area */}
        <section className="flex-1 w-full flex flex-col items-center justify-center text-center gap-6 px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={announcement}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-4xl"
            >
              <h2 className={cn(
                "text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-tight mb-4 transition-colors duration-500",
                isSpeaking ? "text-blue-600" : "text-slate-900",
                isReading && "text-indigo-600 animate-pulse"
              )}>
                {isReading ? 'Scanning...' : announcement}
              </h2>
              <div className="flex items-center justify-center gap-3">
                <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-[0.4em]">
                  {isActive ? 'Intelligent environment scan' : 'Vision System Paused'}
                </p>
                {isActive && (
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-2 h-2 rounded-full bg-blue-500"
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Vision Portal */}
        <section className="relative w-full max-w-5xl aspect-video rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl mb-8 group">
          <motion.video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-all duration-1000",
              isActive ? "opacity-100 scale-100" : "opacity-30 scale-105 blur-lg"
            )}
            style={{ transform: 'scaleX(-1)' }}
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 z-10 w-full h-full pointer-events-none"
          />
          
          {/* Status Overlay */}
          {!isActive && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 backdrop-blur-[2px]">
              <div className="text-center p-8 bg-white/40 backdrop-blur-xl rounded-[2.5rem] border border-white/20">
                <CameraOff className="w-12 h-12 text-slate-400 mx-auto mb-4 opacity-50" />
                <p className="text-slate-900 font-black uppercase tracking-widest text-xs">Vision Portal Closed</p>
              </div>
            </div>
          )}

          {/* Loading States */}
          {isActive && (visionLoading || faceLoading) && (
            <div className="absolute top-8 left-8 z-20 flex items-center gap-3 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full border border-white/40">
              <Activity className="w-4 h-4 text-blue-600 animate-spin" />
              <p className="text-blue-600 font-bold text-[10px] tracking-widest uppercase">Initializing Neural Engines...</p>
            </div>
          )}

          {/* OCR / Scan Indicator */}
          <AnimatePresence>
            {isReading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
              >
                <div className="w-full h-1.5 bg-indigo-500/80 absolute top-0 shadow-[0_0_20px_rgba(79,70,229,0.8)] animate-scan" />
                <div className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold text-sm tracking-widest uppercase shadow-xl">Scanning Surroundings</div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Decorative Frame */}
          <div className="absolute inset-0 border-[12px] md:border-[20px] border-white/30 pointer-events-none rounded-[2.5rem] md:rounded-[3.5rem]" />
        </section>

        {/* Floating Settings Panel */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="absolute bottom-32 right-6 md:right-12 z-50 w-80 bg-white/90 backdrop-blur-2xl p-6 rounded-[2rem] shadow-2xl border border-white/40"
            >
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-black text-xs tracking-[0.2em] uppercase text-slate-400">Speech Settings</h4>
                <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-slate-900"><Info className="w-4 h-4" /></button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Speaking Speed: {rate.toFixed(1)}x</label>
                  <input 
                    type="range" min="0.5" max="2" step="0.1" value={rate}
                    onChange={(e) => setRate(parseFloat(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Volume: {(volume * 100).toFixed(0)}%</label>
                  <input 
                    type="range" min="0" max="1" step="0.1" value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Voice Engine</label>
                  <select 
                    value={selectedVoice?.name}
                    onChange={(e) => setSelectedVoice(voices.find(v => v.name === e.target.value) || null)}
                    className="w-full p-3 bg-slate-50 rounded-xl text-xs font-bold border-none focus:ring-2 ring-blue-100"
                  >
                    {voices.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        <footer className="w-full flex flex-col items-center gap-6 pb-6">
          <div className="bg-white/60 backdrop-blur-xl p-2.5 md:p-3.5 rounded-full flex items-center gap-2 md:gap-4 shadow-xl border border-white/60">
            <button
              onClick={toggleSystem}
              aria-label={isActive ? "Stop detection" : "Start detection"}
              className={cn(
                "px-8 md:px-14 py-4 md:py-6 rounded-full font-black text-sm md:text-base tracking-widest uppercase transition-all flex items-center gap-3 active:scale-95 touch-manipulation shadow-lg",
                isActive 
                  ? "bg-slate-900 text-white shadow-slate-200" 
                  : "bg-blue-600 text-white shadow-blue-200"
              )}
            >
              {isActive ? <CameraOff className="w-6 h-6" /> : <Camera className="w-6 h-6" />}
              <span>{isActive ? 'Pause' : 'Activate Vision'}</span>
            </button>
            
            {isActive && (
              <button
                onClick={readText}
                disabled={isReading}
                aria-label="Read text from surroundings"
                className={cn(
                  "p-4 md:p-6 rounded-full font-bold transition-all flex items-center justify-center active:scale-95 touch-manipulation shadow-lg",
                  isReading ? "bg-indigo-50 text-indigo-400" : "bg-indigo-600 text-white shadow-indigo-200"
                )}
              >
                <Type className="w-6 h-6" />
              </button>
            )}

            <button
              onClick={() => speak(announcement, true)}
              aria-label="Repeat last announcement"
              className="p-4 md:p-6 rounded-full bg-white text-slate-400 hover:text-blue-600 transition-all border border-slate-100 active:scale-95 shadow-md"
            >
              <Volume2 className="w-6 h-6" />
            </button>
          </div>

          <div className="flex items-center gap-10 text-slate-400">
            <button 
              onClick={() => triggerSOS(speak)}
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-red-500/70 hover:text-red-600 transition-colors py-2"
            >
              <AlertTriangle className="w-4 h-4" />
              Emergency Protocol
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </footer>
      </main>

      {/* Permissions Error State */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex items-center justify-center bg-white/95 backdrop-blur-2xl p-8"
          >
            <div className="text-center max-w-sm">
              <div className="w-24 h-24 bg-red-50 rounded-[3rem] flex items-center justify-center mx-auto mb-10">
                <AlertTriangle className="w-10 h-10 text-red-500" />
              </div>
              <h3 className="text-4xl font-black text-slate-900 mb-6 tracking-tighter uppercase">Permission Required</h3>
              <p className="text-slate-500 mb-12 font-medium leading-relaxed">Camera access is essential for Drishti to see your world. Please enable it in your browser settings.</p>
              <button
                onClick={() => window.location.reload()}
                className="w-full py-6 bg-slate-900 text-white font-black rounded-full shadow-2xl shadow-slate-300 transition-all active:scale-95 uppercase tracking-widest"
              >
                Re-request Access
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
