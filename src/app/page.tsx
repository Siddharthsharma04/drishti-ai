'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Mic, 
  Shield, 
  Zap, 
  Search, 
  Navigation2, 
  Languages, 
  Accessibility,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter">DRISHTI AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a>
            <a href="#accessibility" className="hover:text-blue-600 transition-colors">Accessibility</a>
          </div>
          <Link 
            href="/dashboard"
            className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all active:scale-95"
          >
            Launch App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-50 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-50 blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-widest uppercase mb-8"
          >
            <Zap className="w-3 h-3 fill-current" />
            Next-Gen Assistive Vision
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
          >
            AI Vision for the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Visually Impaired</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 font-medium leading-relaxed mb-12"
          >
            Drishti AI uses real-time computer vision to detect objects, read surroundings, 
            and guide you safely through your environment using natural voice feedback.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              href="/dashboard"
              className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-[2rem] font-bold text-lg shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              Start Detection
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="w-full sm:w-auto px-10 py-5 bg-slate-100 text-slate-900 rounded-[2rem] font-bold text-lg hover:bg-slate-200 transition-all active:scale-95">
              Watch Demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">Powerful Features</h2>
            <p className="text-slate-500 font-medium">Built with cutting-edge AI for maximum reliability.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: <Search className="w-6 h-6 text-blue-600" />,
                title: "Real-time Detection",
                desc: "Identify people, vehicles, obstacles, and everyday objects instantly."
              },
              {
                icon: <Mic className="w-6 h-6 text-indigo-600" />,
                title: "Voice Guidance",
                desc: "Natural human-like voice feedback for a hands-free experience."
              },
              {
                icon: <Navigation2 className="w-6 h-6 text-blue-600" />,
                title: "Smart Navigation",
                desc: "Estimates distance and direction to help you move safely."
              },
              {
                icon: <Eye className="w-6 h-6 text-indigo-600" />,
                title: "OCR Reading",
                desc: "Scan and read documents, signboards, and medicine labels aloud."
              },
              {
                icon: <Shield className="w-6 h-6 text-blue-600" />,
                title: "Emergency SOS",
                desc: "Instantly share your location with emergency contacts when needed."
              },
              {
                icon: <Languages className="w-6 h-6 text-indigo-600" />,
                title: "Multi-Language",
                desc: "Voice support in multiple languages with adjustable speed."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="group p-8 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-50 group-hover:scale-110 transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-tight">
                Simple. <br />
                Seamless. <br />
                Invisible.
              </h2>
              <div className="space-y-12">
                {[
                  { step: "01", title: "Open Camera", desc: "Launch the app and give camera permissions. Drishti starts scanning immediately." },
                  { step: "02", title: "AI Analysis", desc: "Our lightweight, on-device AI identifies objects and paths in real-time." },
                  { step: "03", title: "Voice Guidance", desc: "Natural voice instructions guide you safely through your surroundings." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-black text-blue-100">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2 tracking-tight">{item.title}</h4>
                      <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 relative">
              <motion.div 
                initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
                whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                className="w-full aspect-square bg-gradient-to-br from-blue-600 to-indigo-600 rounded-[4rem] p-1 shadow-2xl overflow-hidden"
              >
                <div className="w-full h-full bg-slate-900 rounded-[3.8rem] flex items-center justify-center relative">
                   <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=2080&auto=format&fit=crop')] bg-cover" />
                   <div className="relative z-10 text-center">
                     <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                       <Eye className="w-10 h-10 text-white" />
                     </div>
                     <p className="text-white font-bold tracking-widest uppercase text-xs">AI Active Processing</p>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessibility Section */}
      <section id="accessibility" className="py-24 px-6 bg-slate-900 text-white rounded-[4rem] mx-6 mb-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Accessibility className="w-8 h-8" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8">Accessibility First</h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg font-medium leading-relaxed mb-16">
            Designed specifically for the visually impaired, Drishti AI features high contrast modes, 
            screen-reader optimizations, and a minimal UI to ensure ease of use for everyone.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Screen Reader Optimized",
              "High Contrast Mode",
              "Keyboard Navigation",
              "Voice Controlled"
            ].map((text, i) => (
              <div key={i} className="p-6 border border-white/10 rounded-3xl hover:bg-white/5 transition-all">
                <p className="font-bold tracking-tight">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter">DRISHTI AI</span>
            </div>
            <div className="flex gap-8 text-sm font-semibold text-slate-500">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all">
                <div className="w-5 h-5 flex items-center justify-center font-bold text-xs">X</div>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all">
                <div className="w-5 h-5 flex items-center justify-center font-bold text-xs">GH</div>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all">
                <div className="w-5 h-5 flex items-center justify-center font-bold text-xs">IG</div>
              </a>
            </div>
          </div>
          <div className="text-center text-slate-400 text-sm font-medium">
            © 2026 Drishti AI. Empowering vision through intelligence.
          </div>
        </div>
      </footer>
    </div>
  );
}
