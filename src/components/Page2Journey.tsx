import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, CloudRain, Sun, Feather, Send } from 'lucide-react';
import { soundEngine } from '../services/soundEngine';

interface Page2Props {
  onComplete: () => void;
}

export const Page2Journey: React.FC<Page2Props> = ({ onComplete }) => {
  // Scene progress: 'beginnings' | 'choice' | 'storms' | 'growth' | 'band_dissolve' | 'six_values' | 'envelope' | 'letter' | 'transition'
  const [scene, setScene] = useState<
    'beginnings' | 'choice' | 'storms' | 'growth' | 'band_dissolve' | 'six_values' | 'envelope' | 'letter' | 'transition'
  >('beginnings');

  // Letter interaction & triggers
  const [waxSealBroken, setWaxSealBroken] = useState(false);

  // Start background music for Page 2
  useEffect(() => {
    soundEngine.startBackgroundMusic('journey');
  }, []);

  // Handle wax seal click
  const handleOpenLetter = () => {
    soundEngine.playWaxSealCrack();
    setWaxSealBroken(true);
    setTimeout(() => {
      setScene('letter');
    }, 800);
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden z-10 px-4 py-8 text-center">
      {/* SCENE 1 — BEGINNINGS */}
      <AnimatePresence>
        {scene === 'beginnings' && (
          <motion.div
            key="scene-beginnings"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-5"
          >
            <h2 className="font-script text-4xl sm:text-5xl text-white gold-glow">
              Every friendship has a beginning...
            </h2>

            <p className="font-serif-title text-xl sm:text-2xl text-pink-200/90">
              Some begin with a simple "Hi"...
            </p>

            <p className="font-serif-title text-xl sm:text-2xl text-purple-200/90">
              Some begin with a smile...
            </p>

            <p className="font-script text-3xl sm:text-4xl text-blue-200 blue-glow pt-2">
              And some become the most beautiful part of our lives.
            </p>

            <button
              onClick={() => {
                soundEngine.playClick();
                setScene('choice');
              }}
              className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Next →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 2 — CHOICE (STAY FOREVER) */}
      <AnimatePresence>
        {scene === 'choice' && (
          <motion.div
            key="scene-choice"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-5"
          >
            {/* Feathers Graphic */}
            <div className="relative w-64 h-24 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="text-amber-300 drop-shadow-[0_0_12px_#fde047] mx-2"
              >
                <Feather className="w-10 h-10 rotate-45" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: 0.5 }}
                className="text-pink-300 drop-shadow-[0_0_12px_#f472b6] mx-2"
              >
                <Feather className="w-10 h-10 -rotate-45" />
              </motion.div>
            </div>

            <p className="font-script text-3xl sm:text-4xl text-white gold-glow">
              Some people walk beside us for a while...
            </p>

            <p className="font-script text-3xl sm:text-4xl text-pink-200 blue-glow">
              Some choose to stay forever.
            </p>

            <button
              onClick={() => {
                soundEngine.playClick();
                setScene('storms');
              }}
              className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Next →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 3 — STORMS (RAIN & UMBRELLA) */}
      <AnimatePresence>
        {scene === 'storms' && (
          <motion.div
            key="scene-storms"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-5"
          >
            <div className="flex items-center gap-4">
              <CloudRain className="w-10 h-10 text-blue-300 animate-bounce" />
              <Sun className="w-10 h-10 text-amber-300 animate-spin" />
            </div>

            <p className="font-script text-3xl sm:text-4xl text-white gold-glow">
              Friendship isn't about never facing storms...
            </p>

            <p className="font-script text-3xl sm:text-4xl text-amber-200 blue-glow">
              It's about never facing them alone.
            </p>

            <button
              onClick={() => {
                soundEngine.playClick();
                setScene('growth');
              }}
              className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Next →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 4 — GROWTH */}
      <AnimatePresence>
        {scene === 'growth' && (
          <motion.div
            key="scene-growth"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-5"
          >
            <div className="p-3 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              <Sparkles className="w-8 h-8 text-emerald-300" />
            </div>

            <p className="font-script text-3xl sm:text-4xl text-white gold-glow">
              Some friendships grow quietly...
            </p>

            <p className="font-serif-title text-xl sm:text-2xl text-emerald-200">
              Until one day...
            </p>

            <h2 className="font-script text-4xl sm:text-5xl text-pink-300 blue-glow">
              They become family.
            </h2>

            <button
              onClick={() => {
                soundEngine.playClick();
                setScene('band_dissolve');
              }}
              className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Next →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 5 — THE BAND DISSOLVES */}
      <AnimatePresence>
        {scene === 'band_dissolve' && (
          <motion.div
            key="scene-band-dissolve"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-5"
          >
            <div className="w-24 h-24 rounded-full border-4 border-pink-400/80 bg-purple-500/20 shadow-[0_0_24px_#f472b6] flex items-center justify-center">
              <Heart className="w-10 h-10 text-pink-300 fill-pink-300" />
            </div>

            <p className="font-script text-3xl sm:text-4xl text-white gold-glow">
              People think... A friendship band creates a friendship.
            </p>

            <p className="font-script text-3xl sm:text-4xl text-blue-200 blue-glow">
              Not every friendship needs a band... Some bonds only need heart.
            </p>

            <button
              onClick={() => {
                soundEngine.playClick();
                setScene('six_values');
              }}
              className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Next →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 6 — SIX VALUES */}
      <AnimatePresence>
        {scene === 'six_values' && (
          <motion.div
            key="scene-six-values"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-6"
          >
            <h3 className="font-serif-title text-xl sm:text-2xl text-purple-200/90 tracking-widest uppercase">
              The Six Pillars of Our Bond
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left w-full">
              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 border-l-4 border-red-400">
                <div className="p-2.5 bg-red-500/20 rounded-full text-red-300">
                  <Heart className="w-5 h-5 fill-red-400 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">❤️ TRUST</h4>
                  <p className="text-xs text-white/70">An unshakeable faith in each other.</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 border-l-4 border-pink-400">
                <div className="p-2.5 bg-pink-500/20 rounded-full text-pink-300">
                  <Sparkles className="w-5 h-5 text-pink-300" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">🌸 CARE</h4>
                  <p className="text-xs text-white/70">Pink petals falling on a warm breeze.</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 border-l-4 border-amber-400">
                <div className="p-2.5 bg-amber-500/20 rounded-full text-amber-300">
                  <Heart className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">🤝 SUPPORT</h4>
                  <p className="text-xs text-white/70">Two hands clasping with golden sparkles.</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 border-l-4 border-purple-400">
                <div className="p-2.5 bg-purple-500/20 rounded-full text-purple-300">
                  <Sun className="w-5 h-5 text-purple-300" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">😊 UNDERSTANDING</h4>
                  <p className="text-xs text-white/70">Peaceful silence under the moonlit tree.</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 border-l-4 border-blue-400">
                <div className="p-2.5 bg-blue-500/20 rounded-full text-blue-300">
                  <Sparkles className="w-5 h-5 text-blue-300" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">💙 LOYALTY</h4>
                  <p className="text-xs text-white/70">Two stars locked side by side forever.</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 border-l-4 border-indigo-400">
                <div className="p-2.5 bg-indigo-500/20 rounded-full text-indigo-300">
                  <Heart className="w-5 h-5 text-indigo-300" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">✨ PRESENCE</h4>
                  <p className="text-xs text-white/70">Quiet companionship without needing words.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                soundEngine.playChime();
                setScene('envelope');
              }}
              className="mt-2 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Open Special Letter for Dhanushka →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 7 — ENVELOPE WITH WAX SEAL */}
      <AnimatePresence>
        {scene === 'envelope' && (
          <motion.div
            key="scene-envelope"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.2 }}
            className="max-w-md mx-auto my-auto"
          >
            <p className="font-script text-3xl sm:text-4xl text-amber-100 gold-glow mb-6">
              This letter carries everything my heart could never say aloud...
            </p>

            {/* Envelope Card */}
            <div className="relative w-full h-72 bg-gradient-to-b from-[#fef3c7] to-[#fde68a] text-slate-800 rounded-3xl p-6 shadow-2xl border-4 border-amber-300/80 flex flex-col items-center justify-between overflow-hidden">
              <div className="w-full flex justify-between items-center border-b border-amber-800/20 pb-2">
                <span className="font-serif-title font-bold text-amber-900 text-sm">PERSONAL & CONFIDENTIAL</span>
                <span className="text-xs text-amber-800 italic">August 2026</span>
              </div>

              <div className="text-center my-auto">
                <h3 className="font-script text-3xl text-amber-900">To My Dearest Sister & Best Friend</h3>
                <p className="font-cursive text-2xl text-pink-700 font-bold">Dhanushka ❤️</p>
              </div>

              {/* Wax Seal Button */}
              <button
                onClick={handleOpenLetter}
                disabled={waxSealBroken}
                className="relative group z-20 focus:outline-none cursor-pointer"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-red-700 via-red-600 to-pink-600 border-2 border-amber-200 shadow-[0_0_20px_rgba(220,38,38,0.8)] flex flex-col items-center justify-center text-white transition-all group-hover:scale-105 active:scale-95">
                  <Heart className="w-8 h-8 fill-amber-200 text-amber-200 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-200 mt-0.5">OPEN</span>
                </div>
              </button>

              <p className="text-xs text-amber-800 font-medium animate-bounce mt-2">
                Click the Wax Seal to Open ❤️
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 8 — UNFOLDING LETTER WITH FULL CONTENT AT ONCE */}
      <AnimatePresence>
        {scene === 'letter' && (
          <motion.div
            key="scene-letter"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-2xl mx-auto rounded-3xl p-6 sm:p-10 shadow-2xl border border-amber-200/50 text-left relative overflow-hidden bg-[#fdf8f0] text-[#2d1b1b]"
          >
            {/* Letter Header */}
            <div className="border-b-2 border-amber-900/20 pb-4 mb-6 flex justify-between items-end">
              <div>
                <span className="text-xs font-bold tracking-widest text-amber-800 uppercase">A Letter From The Heart</span>
                <h2 className="font-script text-3xl sm:text-4xl text-[#c0392b] font-bold">Our Forever Story</h2>
              </div>
              <span className="text-xs text-amber-800 font-semibold italic">Friendship Day 2026</span>
            </div>

            {/* Full Letter Container */}
            <div className="max-h-[60vh] overflow-y-auto pr-3 space-y-4 font-serif-title text-base sm:text-lg leading-relaxed text-[#2c1810]">
              <div className="font-script text-3xl sm:text-4xl text-[#b91c1c] text-center font-bold mb-4 drop-shadow-sm">
                💙 To My Dearest Best Friend &amp; Sister, Dhanushka 🌸🫂
              </div>

              <p className="font-bold text-[#b91c1c] text-lg sm:text-xl text-center bg-rose-100/60 p-3 rounded-2xl border border-rose-300/50">
                Happy Friendship Day, My Best Friend... My Sister... My Forever Family. 🤍✨
              </p>

              <p className="text-stone-800">
                Some people come into our lives and become unforgettable. ❤️ You are that person for me. You're not just my best friend—you are the sister that life gifted me. 🥹💙 I may not have been born with a sister, but I'm truly blessed to have one in you. 🌸
              </p>

              <p className="text-stone-800">
                Every laugh 😂, every conversation 💬, every memory 📸, and every moment we shared has a special place in my heart. Thank you for making my life happier just by being a part of it. 💖
              </p>

              <p className="text-stone-800">
                If I ever made you feel bad without realizing it, I'm truly sorry. 🥺❤️ Hurting you is the last thing I would ever want because you're not just my friend... you're my sister. 🤍
              </p>

              <div className="bg-amber-100/80 p-5 rounded-2xl border-l-4 border-[#b91c1c] my-4 shadow-sm space-y-2">
                <p className="font-bold text-[#b91c1c] text-lg">🌼 This August is the most special month of my life.</p>
                <p className="text-amber-950 font-medium">It gave me two beautiful reasons to smile. 🥹💙</p>
                <p className="text-amber-950">On one special day, I get to celebrate my best friend. 🤝💙</p>
                <p className="text-amber-950">A few days later, I get to celebrate my little sister with Raksha Bandhan. 🪢❤️</p>
                <p className="text-amber-950">I don't know how many people are lucky enough to celebrate both Friendship Day and Raksha Bandhan with the same person...</p>
                <p className="font-bold text-[#b91c1c] text-base">But I know I am. 🥹🤍</p>
              </div>

              <p className="font-bold text-[#b91c1c] text-lg sm:text-xl">
                You'll be the very first person to tie a Rakhi on my wrist. 🧿🪢❤️
              </p>

              <p className="text-stone-800">For others, it may just be a thread...</p>
              <p className="text-stone-800 italic">But for me...</p>
              <p className="text-stone-900 font-semibold">It is a memory... An emotion... A blessing... And something I'll treasure forever. 🤍✨</p>

              <p className="text-stone-800">Whenever I look at that Rakhi, I'll remember not just a festival, but the beautiful bond we share as best friends and as brother and sister. 🫂🌸</p>

              <div className="p-4 bg-pink-100/70 rounded-2xl border border-pink-300/60 my-3 space-y-2">
                <p className="font-bold text-[#9f1239]">Today, I don't want expensive gifts. 🎁</p>
                <p className="font-bold text-[#b91c1c] text-lg">I only want one promise from my best friend... from my sister. 🥹🤝❤️</p>

                <div className="space-y-2 pl-3 border-l-3 border-rose-500 font-sans-body text-sm sm:text-base text-slate-800 my-2 font-medium">
                  <p>🤍 Promise me that you'll never ignore me.</p>
                  <p>🌸 Promise me that no matter how busy life becomes, you'll never let our bond fade away.</p>
                  <p>🫂 Promise me that you'll always treat me as your elder brother and your best friend.</p>
                  <p>❤️ And please... never break the promise you once made to me.</p>
                </div>
              </div>

              <p className="text-stone-800">That's all I ask. 🥹</p>
              <p className="text-stone-800">Life may change... 🌍 Time may pass... ⏳ But I hope our friendship and our brother-sister bond never change. 🤍</p>
              <p className="text-stone-800">If we're ever far apart, I'll still pray for your happiness every single day. 🙏💖</p>

              <p className="font-bold text-[#b91c1c] text-xl pt-2 bg-rose-50 p-3 rounded-xl border border-rose-200 text-center">
                Because some people are unforgettable... And for me... That person will always be you. ❤️
              </p>

              <div className="space-y-1 text-stone-900 font-medium pt-2">
                <p>Thank you for being my best friend. 🤝💙</p>
                <p>Thank you for becoming my sister. 🫂🌸</p>
                <p>Thank you for making my life brighter with your presence. ✨</p>
                <p>Thank you for giving me two beautiful reasons to celebrate this August. 🥹❤️</p>
                <p>I never want to lose this beautiful bond. 🤍</p>
              </div>

              <div className="py-3 text-center font-bold text-[#b91c1c] text-lg bg-amber-50 rounded-xl border border-amber-200 space-y-1 my-3">
                <p>💙 Happy Friendship Day, My Best Friend.</p>
                <p>🪢 Happy Raksha Bandhan in advance, My Dearest Little Sister.</p>
              </div>

              <p className="text-center font-semibold text-stone-900 pt-1">
                No matter where life takes us... You'll always be my best friend... You'll always be my sister... And you'll always have a special place in my heart. ❤️🫂✨
              </p>

              {/* Signature Section */}
              <div className="pt-6 border-t border-amber-900/20 text-center">
                <p className="font-script text-2xl text-[#c0392b]">With endless love, gratitude, and countless memories... ❤️</p>
                <p className="font-script text-2xl text-[#2d1b1b] font-bold mt-1">
                  Your Best Friend, Your Brother <span className="text-[#c0392b]">Prudhvi ✍️</span>
                </p>
              </div>
            </div>

            {/* Move-Next Cue Footer */}
            <div className="mt-6 pt-4 border-t border-amber-900/20 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-amber-900 font-semibold flex items-center gap-1 animate-bounce-soft">
                ▼ Scroll to read full letter
              </span>
              <button
                onClick={() => {
                  soundEngine.playChime();
                  setScene('transition');
                  setTimeout(() => {
                    onComplete();
                  }, 1800);
                }}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-600 via-rose-600 to-red-600 text-white font-bold text-sm shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Continue to Questionnaire</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 9 — LETTER END */}
      <AnimatePresence>
        {scene === 'letter_end' && (
          <motion.div
            key="scene-letter-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-xl mx-auto text-center py-12"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-block p-5 bg-pink-500/20 rounded-full border border-pink-300/40 mb-6"
            >
              <Heart className="w-12 h-12 text-pink-400 fill-pink-400 animate-pulse" />
            </motion.div>

            <h2 className="font-script text-5xl sm:text-6xl text-white gold-glow">
              Thank you...
            </h2>
            <p className="font-script text-4xl sm:text-5xl text-blue-200 blue-glow mt-4">
              For reading my heart.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 10 — PAPER AIRPLANE TRANSITION */}
      <AnimatePresence>
        {scene === 'transition' && (
          <motion.div
            key="scene-transition"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1.1, y: -20 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="flex items-center gap-3 text-white gold-glow"
          >
            <Send className="w-16 h-16 text-amber-300" />
            <span className="font-script text-3xl">Carrying your letter to Page 3...</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
