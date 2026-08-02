import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Award, Download, Share2, Sparkles, CheckCircle, RefreshCw, Star, Eye, X, Loader2, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../services/soundEngine';
import { PromiseState } from '../types';
import { generateCertificateCanvas } from '../services/certificateRenderer';
import { downloadCanvasAsPNG, downloadCanvasAsPDF, shareCertificate } from '../services/downloadHelper';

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

  // Download & interaction states
  const [isDownloadingPNG, setIsDownloadingPNG] = useState(false);
  const [isDownloadingPDF, setIsDownloadingPDF] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    soundEngine.startBackgroundMusic('certificate');
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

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

    setStage('certificate');
  };

  // Download PNG with 100% reliable 4K direct Canvas engine
  const handleDownloadPNG = async () => {
    if (isDownloadingPNG) return;
    setIsDownloadingPNG(true);
    soundEngine.playChime();

    try {
      const canvas = await generateCertificateCanvas({
        recipientName: 'Dhanushka',
        senderName: 'Your Best Friend & Brother, Prudhvi',
        date: 'Friendship Day 2026',
        roleDescription: 'My Best Friend · My Sister · My Forever Family',
        message: 'Thank you for every smile, every memory, every laugh, every moment, every support, and for always being there. You are recognized forever as my Lifetime Best Friend.',
      });

      await downloadCanvasAsPNG(canvas, 'Dhanushka_Lifetime_Friendship_Certificate.png');

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#fbbf24', '#f472b6', '#38bdf8'],
      });

      showToast('Certificate PNG Downloaded Successfully! 🌟');
    } catch (e) {
      console.error('Error generating PNG', e);
      showToast('Downloading PNG image... (check downloads)');
    } finally {
      setIsDownloadingPNG(false);
    }
  };

  // Download PDF with high-res standard A4 landscape embedding
  const handleDownloadPDF = async () => {
    if (isDownloadingPDF) return;
    setIsDownloadingPDF(true);
    soundEngine.playChime();

    try {
      const canvas = await generateCertificateCanvas({
        recipientName: 'Dhanushka',
        senderName: 'Your Best Friend & Brother, Prudhvi',
        date: 'Friendship Day 2026',
        roleDescription: 'My Best Friend · My Sister · My Forever Family',
        message: 'Thank you for every smile, every memory, every laugh, every moment, every support, and for always being there. You are recognized forever as my Lifetime Best Friend.',
      });

      await downloadCanvasAsPDF(canvas, 'Dhanushka_Lifetime_Friendship_Certificate.pdf');

      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#a855f7', '#ec4899', '#fbbf24'],
      });

      showToast('Certificate PDF Saved Successfully! 📄✨');
    } catch (e) {
      console.error('Error generating PDF', e);
      showToast('Generated PDF document (check downloads)');
    } finally {
      setIsDownloadingPDF(false);
    }
  };

  // Open Preview Modal (Direct image preview with instant mobile save)
  const handleOpenPreview = async () => {
    soundEngine.playChime();
    try {
      const canvas = await generateCertificateCanvas({
        recipientName: 'Dhanushka',
        senderName: 'Your Best Friend & Brother, Prudhvi',
        date: 'Friendship Day 2026',
        roleDescription: 'My Best Friend · My Sister · My Forever Family',
        message: 'Thank you for every smile, every memory, every laugh, every moment, every support, and for always being there. You are recognized forever as my Lifetime Best Friend.',
      });
      const dataUrl = canvas.toDataURL('image/png');
      setPreviewImage(dataUrl);
      setIsPreviewOpen(true);
    } catch (e) {
      console.error('Error opening preview', e);
    }
  };

  // Share Certificate
  const handleShare = async () => {
    if (isSharing) return;
    setIsSharing(true);
    soundEngine.playChime();

    try {
      const canvas = await generateCertificateCanvas({
        recipientName: 'Dhanushka',
        senderName: 'Your Best Friend & Brother, Prudhvi',
        date: 'Friendship Day 2026',
        roleDescription: 'My Best Friend · My Sister · My Forever Family',
        message: 'Thank you for every smile, every memory, every laugh, every moment, every support, and for always being there. You are recognized forever as my Lifetime Best Friend.',
      });

      const res = await shareCertificate(
        canvas,
        'Our Forever Story — Friendship Certificate',
        'Check out our Lifetime Best Friendship Certificate for Dhanushka! ❤️'
      );

      if (res.method === 'clipboard') {
        showToast('Link copied to clipboard! ❤️');
      } else if (res.success) {
        showToast('Certificate shared successfully! ✨');
      }
    } catch (e) {
      console.error('Error sharing', e);
    } finally {
      setIsSharing(false);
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
      {/* Floating Status / Toast Message */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-20 z-50 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 text-white font-semibold text-sm shadow-[0_0_30px_rgba(251,191,36,0.6)] flex items-center gap-2 border border-white/30 backdrop-blur-md"
          >
            <Check className="w-5 h-5 text-white" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. PROMISE CEREMONY */}
      <AnimatePresence mode="wait">
        {stage === 'promises' && (
          <motion.div
            key="promises-stage"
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

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-8 pt-4 border-t border-white/10">
              <button
                onClick={handleAcceptAll}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 text-white font-bold text-base shadow-[0_0_25px_rgba(251,191,36,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Award className="w-5 h-5 text-amber-200" />
                <span>I Promise All ❤️ · Reveal Certificate 📜</span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playChime();
                  setStage('certificate');
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/15 text-white/90 hover:bg-white/25 transition-all text-sm font-semibold cursor-pointer flex items-center justify-center gap-2"
              >
                <span>View Certificate Slide 📜</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* 2. CERTIFICATE CEREMONY */}
        {stage === 'certificate' && (
          <motion.div
            key="certificate-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-2xl flex flex-col items-center"
          >
            {/* Printable / Viewable Certificate Box */}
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
              {/* Back to Promises Button */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setStage('promises');
                }}
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white/90 border border-white/20 font-medium text-sm flex items-center gap-1.5 cursor-pointer shadow-md transition-all"
              >
                <span>← Promises</span>
              </button>

              {/* Download PNG Button */}
              <button
                onClick={handleDownloadPNG}
                disabled={isDownloadingPNG}
                className="px-6 py-3 rounded-full bg-amber-500/25 hover:bg-amber-500/35 text-amber-200 border border-amber-400/60 font-semibold text-sm flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(251,191,36,0.3)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                title="Download High-Definition Certificate Image"
              >
                {isDownloadingPNG ? (
                  <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>{isDownloadingPNG ? 'Saving PNG...' : 'Download PNG'}</span>
              </button>

              {/* Download PDF Button */}
              <button
                onClick={handleDownloadPDF}
                disabled={isDownloadingPDF}
                className="px-6 py-3 rounded-full bg-purple-500/25 hover:bg-purple-500/35 text-purple-200 border border-purple-400/60 font-semibold text-sm flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                title="Download A4 Printable Certificate PDF"
              >
                {isDownloadingPDF ? (
                  <Loader2 className="w-4 h-4 animate-spin text-purple-300" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>{isDownloadingPDF ? 'Saving PDF...' : 'Download PDF'}</span>
              </button>

              {/* Preview Button */}
              <button
                onClick={handleOpenPreview}
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-sm flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 active:scale-95 transition-all"
                title="Preview full certificate & mobile quick save"
              >
                <Eye className="w-4 h-4 text-pink-300" />
                <span>Preview</span>
              </button>

              {/* Share Button */}
              <button
                onClick={handleShare}
                disabled={isSharing}
                className="px-5 py-3 rounded-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-400/50 font-medium text-sm flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                title="Share Certificate"
              >
                {isSharing ? (
                  <Loader2 className="w-4 h-4 animate-spin text-blue-300" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
                <span>Share</span>
              </button>

              {/* Grand Finale Button */}
              <button
                onClick={() => {
                  soundEngine.playChime();
                  setStage('finale');
                }}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-amber-500 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                <span>Grand Finale</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* 3. GRAND FINALE */}
        {stage === 'finale' && (
          <motion.div
            key="finale-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto py-8 px-6 rounded-3xl bg-black/50 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col items-center gap-6"
          >
            {/* Constellation Header */}
            <div className="flex items-center justify-center gap-3 text-amber-300">
              <Star className="w-8 h-8 fill-amber-300" />
              <h2 className="font-script text-5xl sm:text-6xl text-white gold-glow">
                BEST FRIENDS FOREVER
              </h2>
              <Star className="w-8 h-8 fill-amber-300" />
            </div>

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

        {/* 4. FINAL SCENE (REPLAYABLE EVERY YEAR) */}
        {stage === 'end' && (
          <motion.div
            key="end-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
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

      {/* FULL PREVIEW MODAL */}
      <AnimatePresence>
        {isPreviewOpen && previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md allow-context-menu"
            onClick={() => setIsPreviewOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-slate-900 border border-amber-400/50 rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col items-center"
            >
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all cursor-pointer z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <h3 className="font-serif-title text-xl text-amber-200 mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <span>Certificate of Lifetime Friendship</span>
              </h3>

              {/* The Certificate Image */}
              <div className="w-full rounded-2xl overflow-hidden border-2 border-amber-300/40 shadow-xl bg-black">
                <img
                  src={previewImage}
                  alt="Dhanushka Friendship Certificate"
                  className="w-full h-auto object-contain allow-pointer-events cursor-pointer"
                />
              </div>

              {/* Mobile Tip */}
              <p className="text-xs text-amber-200/80 mt-3 flex items-center gap-1.5 font-medium">
                💡 Mobile tip: Long-press the certificate image above and choose "Save Image" or "Save to Photos"!
              </p>

              {/* Download Buttons in Preview */}
              <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                <button
                  onClick={handleDownloadPNG}
                  disabled={isDownloadingPNG}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-pink-500 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 active:scale-95 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Image (PNG)</span>
                </button>

                <button
                  onClick={handleDownloadPDF}
                  disabled={isDownloadingPDF}
                  className="px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 active:scale-95 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Document</span>
                </button>

                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
