import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Award, Download, Share2, Sparkles, CheckCircle, RefreshCw, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { soundEngine } from '../services/soundEngine';
import { PromiseState } from '../types';

interface Page4Props {
  onRestart: () => void;
}

export const Page4PromiseCertificate: React.FC<Page4Props> = ({ onRestart }) => {
  const [stage, setStage] = useState<'promises' | 'certificate' | 'finale' | 'end'>('promises');
  const [promiseState, setPromiseState] = useState<PromiseState>({
    p1: false,
    p2: false,
    p3: false,
    p4: false,
  });

  const [finaleTextStep, setFinaleTextStep] = useState(0);
  const certificateRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    soundEngine.startBackgroundMusic('certificate');
  }, []);

  const promises = [
    { key: 'p1', icon: '🤍', text: "Promise me that you'll never ignore me." },
    { key: 'p2', icon: '🌸', text: "Promise me that no matter how busy life becomes, you'll never let our bond fade away." },
    { key: 'p3', icon: '🫂', text: "Promise me that you'll always treat me as your elder brother and your best friend." },
    { key: 'p4', icon: '❤️', text: "And please... never break the promise you once made to me." },
  ];

  const togglePromise = (key: keyof PromiseState) => {
    soundEngine.playHeartbeat();
    setPromiseState((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      return next;
    });
  };

  const handleAcceptAll = () => {
    soundEngine.playChime();
    setPromiseState({ p1: true, p2: true, p3: true, p4: true });

    // Confetti Fireworks Explosion
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ec4899', '#3b82f6', '#fbbf24', '#a855f7'],
    });

    setTimeout(() => {
      setStage('certificate');
    }, 1500);
  };

  // Download PNG
  const handleDownloadPNG = async () => {
    if (!certificateRef.current) return;
    soundEngine.playChime();
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#0f172a',
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'Dhanushka_Lifetime_Friendship_Certificate.png';
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.error('Error generating PNG', e);
    }
  };

  // Download PDF
  const handleDownloadPDF = async () => {
    if (!certificateRef.current) return;
    soundEngine.playChime();
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height],
      });
      pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
      pdf.save('Dhanushka_Lifetime_Friendship_Certificate.pdf');
    } catch (e) {
      console.error('Error generating PDF', e);
    }
  };

  // Share Certificate
  const handleShare = async () => {
    soundEngine.playChime();
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Our Forever Story — Friendship Certificate',
          text: 'Check out our Lifetime Best Friendship Certificate for Dhanushka! ❤️',
          url: window.location.href,
        });
      } catch (e) {}
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard! ❤️');
    }
  };

  // Finale text progression
  useEffect(() => {
    if (stage === 'finale') {
      const t1 = setTimeout(() => setFinaleTextStep(1), 2200);
      const t2 = setTimeout(() => setFinaleTextStep(2), 4400);
      const t3 = setTimeout(() => setFinaleTextStep(3), 6600);
      const t4 = setTimeout(() => setFinaleTextStep(4), 8800);
      const t5 = setTimeout(() => {
        setStage('end');
      }, 12000);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
        clearTimeout(t5);
      };
    }
  }, [stage]);

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden z-10 px-4 py-8 text-center">
      {/* 1. PROMISE CEREMONY */}
      <AnimatePresence>
        {stage === 'promises' && (
          <motion.div
            key="promises-stage"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full max-w-xl glass-panel-dark p-6 sm:p-10 rounded-3xl border border-white/20 shadow-2xl relative"
          >
            <div className="inline-flex p-3 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 mb-4">
              <Sparkles className="w-8 h-8 animate-spin" />
            </div>

            <h2 className="font-script text-5xl sm:text-6xl text-white gold-glow mb-2">
              One last thing...
            </h2>
            <p className="font-serif-title text-2xl text-amber-200 mb-8">
              Will you promise me these?
            </p>

            <div className="space-y-4 text-left">
              {promises.map((p) => {
                const checked = promiseState[p.key as keyof PromiseState];
                return (
                  <div
                    key={p.key}
                    onClick={() => togglePromise(p.key as keyof PromiseState)}
                    className={`p-4 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer ${
                      checked
                        ? 'bg-amber-500/25 border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-2xl pt-0.5">{p.icon}</div>
                    <p className="text-sm sm:text-base font-medium text-white flex-1 leading-snug">
                      {p.text}
                    </p>
                    <CheckCircle
                      className={`w-6 h-6 transition-colors ${
                        checked ? 'text-amber-300 fill-amber-300/30' : 'text-white/30'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 pt-4 border-t border-white/10">
              <button
                onClick={handleAcceptAll}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-amber-500 to-blue-500 text-white font-bold text-lg shadow-[0_0_25px_rgba(251,191,36,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-5 h-5 fill-white" />
                <span>❤️ I Promise</span>
              </button>

              <button
                onClick={handleAcceptAll}
                className="px-6 py-3.5 rounded-full bg-white/15 text-white/90 hover:bg-white/25 transition-all text-sm font-semibold cursor-pointer"
              >
                🤍 I'll Always Remember
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. CERTIFICATE CEREMONY */}
      <AnimatePresence>
        {stage === 'certificate' && (
          <motion.div
            key="certificate-stage"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
            className="w-full max-w-2xl flex flex-col items-center"
          >
            {/* Printable Certificate Box */}
            <div
              ref={certificateRef}
              className="w-full bg-gradient-to-b from-[#1e1b4b] via-[#0f172a] to-[#020617] rounded-3xl p-8 sm:p-12 border-4 border-amber-400/80 shadow-[0_0_50px_rgba(251,191,36,0.3)] text-center relative overflow-hidden my-4"
            >
              {/* Corner Ornaments */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-amber-300 rounded-tl-xl" />
              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-amber-300 rounded-tr-xl" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-amber-300 rounded-bl-xl" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-amber-300 rounded-br-xl" />

              <div className="flex items-center justify-center gap-2 mb-4 text-amber-300">
                <Award className="w-10 h-10 animate-pulse" />
                <span className="text-xs uppercase tracking-widest font-bold">OFFICIAL MEMORY DIPLOMA</span>
                <Award className="w-10 h-10 animate-pulse" />
              </div>

              <h1 className="font-serif-title text-3xl sm:text-4xl text-amber-200 font-bold tracking-tight mb-2">
                Certificate of Lifetime Best Friendship
              </h1>

              <p className="text-xs text-white/70 uppercase tracking-widest mb-6">PROUDLY PRESENTED TO</p>

              <h2 className="font-script text-6xl sm:text-7xl text-pink-300 blue-glow mb-4">
                Dhanushka
              </h2>

              <p className="font-serif-title text-xl text-amber-100 italic mb-6">
                For being: <span className="font-bold text-white">My Best Friend · My Sister · My Forever Family</span>
              </p>

              <div className="glass-panel p-4 rounded-2xl max-w-lg mx-auto text-xs sm:text-sm text-white/90 leading-relaxed mb-8 border border-amber-300/30">
                Thank you for every smile, every memory, every laugh, every moment, every support, and for always being there. You are recognized forever as my Lifetime Best Friend.
              </div>

              <div className="flex justify-between items-end pt-4 border-t border-amber-400/30 text-xs">
                <div className="text-left">
                  <p className="text-amber-300 font-bold">Signed With Love:</p>
                  <p className="font-script text-2xl text-white">❤️ Your Best Friend &amp; Brother, Prudhvi</p>
                </div>

                <div className="text-right">
                  <p className="text-amber-300 font-bold">Date:</p>
                  <p className="text-white/80">Friendship Day 2026</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
              <button
                onClick={handleDownloadPNG}
                className="px-6 py-3 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/50 font-medium text-sm flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>Download PNG</span>
              </button>

              <button
                onClick={handleDownloadPDF}
                className="px-6 py-3 rounded-full bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 border border-purple-400/50 font-medium text-sm flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>

              <button
                onClick={handleShare}
                className="px-6 py-3 rounded-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-400/50 font-medium text-sm flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Certificate</span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playChime();
                  setStage('finale');
                }}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-amber-500 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-xl hover:scale-105 transition-all"
              >
                <span>Grand Finale</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. GRAND FINALE */}
      <AnimatePresence>
        {stage === 'finale' && (
          <motion.div
            key="finale-stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto py-8 px-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-6"
          >
            {/* Constellation Header */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center justify-center gap-3 text-amber-300"
            >
              <Star className="w-8 h-8 fill-amber-300" />
              <h2 className="font-script text-5xl sm:text-6xl text-white gold-glow">
                BEST FRIENDS FOREVER
              </h2>
              <Star className="w-8 h-8 fill-amber-300" />
            </motion.div>

            <p className="font-script text-3xl sm:text-4xl text-pink-200">
              Thank You...
            </p>

            <p className="font-script text-3xl sm:text-4xl text-purple-200">
              For becoming the sister life gifted me...
            </p>

            <p className="font-serif-title text-xl sm:text-2xl text-amber-200">
              No matter where life takes us...
            </p>

            <p className="font-script text-4xl sm:text-5xl text-blue-200 blue-glow">
              You'll always be my Best Friend... You'll always be my Sister...
            </p>

            <p className="font-script text-4xl sm:text-5xl text-pink-300 gold-glow">
              You'll always have a special place in my heart. ❤️
            </p>

            <button
              onClick={() => {
                soundEngine.playChime();
                setStage('end');
              }}
              className="mt-4 px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 text-white font-bold text-base shadow-[0_0_25px_rgba(236,72,153,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Our Story Continues →</span>
              <Heart className="w-5 h-5 fill-white text-white" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. FINAL SCENE (REPLAYABLE EVERY YEAR) */}
      <AnimatePresence>
        {stage === 'end' && (
          <motion.div
            key="end-stage"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto glass-panel-dark p-8 sm:p-12 rounded-3xl text-center space-y-6 border border-pink-400/40 shadow-2xl"
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-1 shadow-[0_0_30px_rgba(236,72,153,0.6)]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <Heart className="w-10 h-10 text-pink-400 fill-pink-400 animate-pulse" />
              </div>
            </div>

            <h2 className="font-script text-5xl text-white gold-glow">
              Happy Friendship Day
            </h2>

            <p className="font-script text-6xl text-pink-300 blue-glow">
              ❤️ Dhanushka ❤️
            </p>

            <p className="font-cursive text-3xl text-amber-200 italic leading-snug pt-2">
              This story doesn't end here... We'll meet again next Friendship Day. 🌙✨
            </p>

            <button
              onClick={() => {
                soundEngine.playChime();
                onRestart();
              }}
              className="mt-6 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold text-lg shadow-[0_0_30px_rgba(236,72,153,0.8)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto cursor-pointer animate-pulse"
            >
              <RefreshCw className="w-5 h-5" />
              <span>See You Next Friendship Day ❤️</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
