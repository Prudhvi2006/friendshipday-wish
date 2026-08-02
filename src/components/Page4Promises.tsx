import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../services/soundEngine';
import { PromiseState } from '../types';

interface Page4Props {
  onComplete: () => void;
  onBack?: () => void;
}

export const Page4Promises: React.FC<Page4Props> = ({ onComplete, onBack }) => {
  const [promiseState, setPromiseState] = useState<PromiseState>({
    p1: false,
    p2: false,
    p3: false,
    p4: false,
  });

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

    // Confetti celebration
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ec4899', '#3b82f6', '#fbbf24', '#a855f7'],
    });

    setTimeout(() => {
      onComplete();
    }, 600);
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden z-10 px-4 py-8 text-center">
      <motion.div
        key="promises-card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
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

        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center mt-8 pt-4 border-t border-white/10">
          {onBack ? (
            <button
              onClick={onBack}
              className="px-5 py-2.5 rounded-full bg-white/10 text-white/80 hover:bg-white/20 transition-all text-sm font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleAcceptAll}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 text-white font-bold text-base shadow-[0_0_25px_rgba(251,191,36,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Heart className="w-5 h-5 fill-white" />
            <span>I Promise All ❤️ · Next to Certificate</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
