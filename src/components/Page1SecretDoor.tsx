import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wifi, Battery, Moon, Sparkles, Heart } from 'lucide-react';
import { soundEngine } from '../services/soundEngine';

interface Page1Props {
  onComplete: () => void;
}

export const Page1SecretDoor: React.FC<Page1Props> = ({ onComplete }) => {
  // Opening state
  const [stage, setStage] = useState<'opening' | 'handwriting' | 'lockscreen' | 'popup' | 'band' | 'transition'>('opening');
  const [openingTextIndex, setOpeningTextIndex] = useState(0);

  // Lockscreen state
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  // Friendship Popup sub-state
  const [popupTextStep, setPopupTextStep] = useState(0);

  // Band ceremony text step
  const [bandTextStep, setBandTextStep] = useState(0);
  const [bandTied, setBandTied] = useState(false);

  // Clock update
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      );
      setDateStr(
        now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // 1.1 Opening Sequence
  useEffect(() => {
    if (stage === 'opening') {
      soundEngine.startBackgroundMusic('opening');
      setStage('handwriting');
    }
  }, [stage]);

  // Handle Passcode Input
  const handleKeyClick = (num: string) => {
    if (passcode.length >= 4) return;
    soundEngine.playClick();
    const nextCode = passcode + num;
    setPasscode(nextCode);

    if (nextCode.length === 4) {
      if (nextCode === '4545') {
        // Correct Passcode
        soundEngine.playChime();
        setTimeout(() => {
          setStage('popup');
        }, 600);
      } else {
        // Wrong Passcode
        soundEngine.playError();
        setPasscodeError(true);
        setTimeout(() => {
          setPasscode('');
          setPasscodeError(false);
        }, 1200);
      }
    }
  };

  const handleBackspace = () => {
    soundEngine.playClick();
    setPasscode((prev) => prev.slice(0, -1));
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden z-10 px-4">
      {/* 1.1 OPENING HANDWRITING */}
      <AnimatePresence>
        {stage === 'handwriting' && (
          <motion.div
            key="handwriting-text"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-2xl px-6 py-10 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-6"
          >
            <motion.h2
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="font-script text-4xl sm:text-6xl text-white/90 gold-glow leading-relaxed"
            >
              Every beautiful story begins with a secret...
            </motion.h2>

            <motion.h3
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="font-script text-3xl sm:text-5xl text-blue-200 blue-glow leading-relaxed"
            >
              This one was made only for one special person.
            </motion.h3>

            <button
              onClick={() => {
                soundEngine.playClick();
                setStage('lockscreen');
              }}
              className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Unlock Secret Door</span>
              <Sparkles className="w-5 h-5 text-amber-300" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1.2 ARTISTIC LOCK SCREEN WITH GLOWING KEYS */}
      <AnimatePresence>
        {stage === 'lockscreen' && (
          <motion.div
            key="artistic-lockscreen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(16px)' }}
            transition={{ duration: 0.5 }}
            className="keypad-container relative flex flex-col items-center justify-center z-10 w-full max-w-md px-6 py-8 sm:py-10 rounded-3xl bg-black/50 backdrop-blur-2xl border border-pink-400/30 shadow-[0_0_80px_rgba(236,72,153,0.35),inset_0_0_30px_rgba(255,255,255,0.1)] select-none"
          >
            {/* Prominent Happy Friendship Day Header (Centered, no entrance animation) */}
            <div className="mb-6 text-center flex flex-col items-center justify-center w-full">
              <div 
                className="inline-flex items-center gap-2.5 px-5 py-2 bg-gradient-to-r from-pink-500/30 via-purple-500/30 to-amber-500/30 rounded-full border border-pink-300/40 mb-3.5 shadow-[0_0_30px_rgba(236,72,153,0.5)]"
              >
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-widest font-serif-title drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  Happy Friendship Day
                </span>
                <Heart className="w-4 h-4 text-pink-400 fill-pink-400 animate-pulse" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-light tracking-wide text-white mb-1.5 font-script gold-glow">
                The Secret Door
              </h2>
              <p className="text-sm italic text-pink-100 font-serif mb-5">
                "Every beautiful story begins with a secret..."
              </p>

              {/* Glowing Passcode Dots */}
              <motion.div 
                animate={passcodeError ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                className="flex items-center justify-center gap-4 mb-3"
              >
                {[0, 1, 2, 3].map((idx) => {
                  const filled = passcode.length > idx;
                  const isCorrect = passcode === '4545';
                  return (
                    <div
                      key={idx}
                      className={`w-4 h-4 rounded-full border transition-all duration-300 flex items-center justify-center ${
                        filled
                          ? isCorrect
                            ? 'bg-pink-500 border-pink-200 shadow-[0_0_25px_#ec4899]'
                            : passcodeError
                            ? 'bg-red-500 border-red-400 shadow-[0_0_25px_#ef4444]'
                            : 'bg-gradient-to-tr from-amber-300 to-pink-400 border-white shadow-[0_0_22px_rgba(251,191,36,1)]'
                          : 'bg-white/15 border-white/30'
                      }`}
                    >
                      {filled && isCorrect && <Heart className="w-2.5 h-2.5 text-white fill-white" />}
                    </div>
                  );
                })}
              </motion.div>

              <p className="text-xs tracking-[0.2em] text-white/80 uppercase font-sans-body drop-shadow">
                {passcodeError ? (
                  <span className="text-red-300 font-bold normal-case tracking-normal animate-pulse">Wrong Passcode. Try Again ❤️</span>
                ) : (
                  <span>Enter passcode to unlock</span>
                )}
              </p>
            </div>

            {/* Custom Artistic Glass Keypad Grid with Soft Glow Borders */}
            <div className="grid grid-cols-3 gap-5 sm:gap-6 my-2">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                <motion.button
                  key={num}
                  whileHover={{ scale: 1.08, boxShadow: '0 0 35px rgba(236,72,153,0.8), inset 0 0 15px rgba(255,255,255,0.4)' }}
                  whileTap={{ scale: 0.92, boxShadow: '0 0 50px rgba(251,191,36,0.9), inset 0 0 20px rgba(255,255,255,0.6)' }}
                  onClick={() => handleKeyClick(num)}
                  className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-2xl font-serif-title font-bold text-white border border-pink-300/30 bg-white/10 backdrop-blur-2xl cursor-pointer transition-all duration-300 focus:outline-none shadow-[0_0_20px_rgba(236,72,153,0.25)] group overflow-hidden hover:border-pink-300 hover:bg-white/20 active:border-amber-300"
                >
                  {/* Shimmer Light Flare */}
                  <span className="absolute inset-0 bg-gradient-to-tr from-pink-500/0 via-amber-300/25 to-purple-500/0 group-hover:from-pink-500/40 group-hover:to-amber-300/40 transition-all duration-300 rounded-full" />
                  <span className="relative z-10 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">{num}</span>
                </motion.button>
              ))}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPasscode('')}
                className="w-18 h-18 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xs font-mono uppercase tracking-widest text-pink-100/90 hover:text-white hover:bg-white/20 transition-all focus:outline-none cursor-pointer"
              >
                Clear
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08, boxShadow: '0 0 35px rgba(236,72,153,0.8), inset 0 0 15px rgba(255,255,255,0.4)' }}
                whileTap={{ scale: 0.92, boxShadow: '0 0 50px rgba(251,191,36,0.9), inset 0 0 20px rgba(255,255,255,0.6)' }}
                onClick={() => handleKeyClick('0')}
                className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-2xl font-serif-title font-bold text-white border border-pink-300/30 bg-white/10 backdrop-blur-2xl cursor-pointer transition-all duration-300 focus:outline-none shadow-[0_0_20px_rgba(236,72,153,0.25)] group overflow-hidden hover:border-pink-300 hover:bg-white/20 active:border-amber-300"
              >
                <span className="absolute inset-0 bg-gradient-to-tr from-pink-500/0 via-amber-300/25 to-purple-500/0 group-hover:from-pink-500/40 group-hover:to-amber-300/40 transition-all duration-300 rounded-full" />
                <span className="relative z-10 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">0</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBackspace}
                className="w-18 h-18 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xs font-mono uppercase tracking-widest text-pink-100/90 hover:text-white hover:bg-white/20 transition-all focus:outline-none cursor-pointer"
              >
                Delete
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1.3 FRIENDSHIP POPUP MODAL */}
      <AnimatePresence>
        {stage === 'popup' && (
          <motion.div
            key="white-dream-popup"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-black/50 backdrop-blur-2xl border border-pink-300/30 text-center shadow-[0_0_60px_rgba(236,72,153,0.3)] flex flex-col items-center justify-center z-30 relative overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.8 }}
              className="inline-flex p-3 rounded-full bg-pink-500/20 text-pink-300 mb-4 border border-pink-300/40"
            >
              <Heart className="w-8 h-8 fill-pink-400 text-pink-300 animate-bounce" />
            </motion.div>

            <h2 className="font-script text-4xl sm:text-5xl text-white gold-glow mb-2">
              Happy Friendship Day
            </h2>

            <p className="font-serif-title text-xl sm:text-2xl text-pink-200/90 tracking-wide mb-1">
              To My Lifetime Friend
            </p>

            <h1 className="font-script text-5xl sm:text-6xl text-pink-300 blue-glow mt-2 mb-6">
              Dhanushka ❤️
            </h1>

            <button
              onClick={() => {
                soundEngine.playChime();
                setStage('band');
              }}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-600 via-rose-600 to-red-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Next Step →</span>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1.4 FRIENDSHIP BAND CEREMONY */}
      <AnimatePresence>
        {stage === 'band' && (
          <motion.div
            key="band-ceremony"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center text-center max-w-xl py-8 px-6 sm:px-10 rounded-3xl bg-black/50 backdrop-blur-2xl border border-pink-500/20 shadow-[0_0_80px_rgba(236,72,153,0.3)] z-30"
          >
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-purple-500/20 border border-pink-400/30 mb-3 shadow-lg">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span className="font-serif-title text-xs sm:text-sm font-semibold tracking-wider text-pink-200 uppercase">
                Happy Friendship Day
              </span>
              <Heart className="w-4 h-4 text-pink-400 fill-pink-400 animate-pulse" />
            </div>

            <h2 className="font-script text-4xl sm:text-5xl text-white gold-glow mb-2">
              Happy Friendship Day
            </h2>

            {/* Realistic Hands & Friendship Band SVG Illustration */}
            <div className="relative w-full max-w-md h-52 my-3 flex items-center justify-center overflow-visible">
              <svg viewBox="0 0 400 200" className="w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                <defs>
                  <linearGradient id="skinLeft" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#e8b99b" />
                    <stop offset="100%" stopColor="#f5ceb3" />
                  </linearGradient>
                  <linearGradient id="skinRight" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0%" stopColor="#dfa888" />
                    <stop offset="100%" stopColor="#f7d4bd" />
                  </linearGradient>
                  <linearGradient id="bandGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="33%" stopColor="#a855f7" />
                    <stop offset="66%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#eab308" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Left Arm & Wrist */}
                <path d="M 0,110 C 70,105 120,100 160,95 C 165,90 170,85 175,80 C 185,75 190,78 192,88 C 193,95 188,102 178,108 C 170,112 165,115 155,118 C 110,128 60,135 0,140 Z" fill="url(#skinLeft)" opacity="0.95" />
                
                {/* Right Arm & Wrist coming to tie/clasp */}
                <path d="M 400,110 C 330,105 280,100 240,95 C 235,90 230,85 225,80 C 215,75 210,78 208,88 C 207,95 212,102 222,108 C 230,112 235,115 245,118 C 290,128 340,135 400,140 Z" fill="url(#skinRight)" opacity="0.95" />

                {/* Clasped / Holding Fingers & Thumb Detail */}
                <path d="M 175,80 C 185,70 198,72 205,80 C 212,88 208,98 198,100 Z" fill="#e2af91" />
                <path d="M 225,80 C 215,70 202,72 195,80 C 188,88 192,98 202,100 Z" fill="#d89f81" />

                {/* Woven Threads / Band wrapping around wrists */}
                <g filter="url(#glow)">
                  {/* The Main Tied Friendship Band */}
                  <rect x="182" y="72" width="36" height="32" rx="16" fill="url(#bandGrad)" stroke="#fef08a" strokeWidth="2.5" />
                  
                  {/* Braided tassels dangling */}
                  <path d="M 190,104 C 185,125 180,145 175,165" stroke="#f472b6" strokeWidth="3" strokeDasharray="4 2" fill="none" />
                  <path d="M 200,104 C 200,128 198,150 200,170" stroke="#38bdf8" strokeWidth="3" strokeDasharray="4 2" fill="none" />
                  <path d="M 210,104 C 215,125 220,145 225,165" stroke="#fbbf24" strokeWidth="3" strokeDasharray="4 2" fill="none" />

                  {/* Golden & Pink Beads on Tassels */}
                  <circle cx="175" cy="165" r="4" fill="#fbbf24" />
                  <circle cx="200" cy="170" r="4" fill="#ec4899" />
                  <circle cx="225" cy="165" r="4" fill="#38bdf8" />

                  {/* Central Heart Emblem on the Band */}
                  <circle cx="200" cy="88" r="10" fill="#ffffff" stroke="#eab308" strokeWidth="1.5" />
                  <path d="M 200,84 C 198,81 194,81 194,85 C 194,89 200,93 200,93 C 200,93 206,89 206,85 C 206,81 202,81 200,84 Z" fill="#ec4899" />
                </g>

                {/* Floating sparkles around hands */}
                <circle cx="150" cy="60" r="2" fill="#fff" opacity="0.8" />
                <circle cx="250" cy="60" r="2.5" fill="#fef08a" opacity="0.9" />
                <circle cx="130" cy="130" r="3" fill="#f472b6" opacity="0.8" />
                <circle cx="270" cy="130" r="2" fill="#38bdf8" opacity="0.8" />
              </svg>

              {/* Band Label Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.1, 1] }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-2 z-20 px-5 py-2 rounded-full backdrop-blur-xl border-2 bg-gradient-to-r from-pink-600/90 via-purple-600/90 to-blue-600/90 border-amber-300 shadow-[0_0_35px_rgba(251,191,36,0.9)] flex items-center gap-2 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                <span className="font-script text-lg sm:text-xl text-white tracking-wider">
                  Happy Friendship Day ❤️
                </span>
                <Heart className="w-4 h-4 text-pink-300 fill-pink-300 animate-pulse" />
              </motion.div>
            </div>

            {/* Emotional Text */}
            <div className="flex flex-col items-center justify-center space-y-1 my-3 mt-6">
              <p className="font-script text-2xl sm:text-3xl text-white gold-glow">
                Some bonds are tied by threads...
              </p>
              <p className="font-script text-2xl sm:text-3xl text-blue-200 blue-glow">
                Ours was tied by destiny.
              </p>
            </div>

            <button
              onClick={() => {
                soundEngine.playChime();
                setStage('transition');
                setTimeout(() => {
                  onComplete();
                }, 1000);
              }}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-600 via-rose-600 to-red-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2 mt-2"
            >
              <span>Begin Our Journey →</span>
              <Heart className="w-4 h-4 text-pink-200 fill-pink-200" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
