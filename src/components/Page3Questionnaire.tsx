import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Music, Send, CheckCircle2, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { soundEngine } from '../services/soundEngine';
import { AnswersState } from '../types';

interface Page3Props {
  onComplete: (answers: AnswersState) => void;
}

export const Page3Questionnaire: React.FC<Page3Props> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0: intro, 1..6: questions, 7: submitting, 8: complete
  const [submittingStatus, setSubmittingStatus] = useState<string>('Collecting your memories...');

  // Floating music notes for Q4
  const [musicNotes, setMusicNotes] = useState<Array<{ id: number; left: number }>>([]);

  const [answers, setAnswers] = useState<AnswersState>({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: '',
    q6: '',
  });

  useEffect(() => {
    soundEngine.startBackgroundMusic('questionnaire');
  }, []);

  const handleQ1Select = (option: string) => {
    soundEngine.playChime();
    setAnswers((prev) => ({ ...prev, q1: option }));
  };

  const handleInputChange = (field: keyof AnswersState, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));

    // Musical note spawn effect for Q4
    if (field === 'q4' && value.length > 0) {
      soundEngine.playPianoNote(440 + (value.length % 8) * 40, 1, 0.1);
      setMusicNotes((prev) => [
        ...prev.slice(-6),
        { id: Date.now(), left: Math.random() * 80 + 10 },
      ]);
    }
  };

  const nextStep = () => {
    soundEngine.playClick();
    if (currentStep < 6) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    soundEngine.playClick();
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setCurrentStep(7); // Submitting stage
    soundEngine.playChime();

    const statuses = [
      'Collecting your memories...',
      'Sending them...',
      'Almost there...',
      'Delivered ❤️',
    ];

    for (let i = 0; i < statuses.length; i++) {
      setSubmittingStatus(statuses[i]);
      await new Promise((res) => setTimeout(res, 1200));
    }

    const now = new Date();
    const payload = {
      id: `resp_${Date.now()}`,
      name: 'Dhanushka',
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      browser: navigator.userAgent,
      device: navigator.platform,
      location: Intl.DateTimeFormat().resolvedOptions().timeZone,
      q1: answers.q1,
      q2: answers.q2,
      q3: answers.q3,
      q4: answers.q4,
      q5: answers.q5,
      q6: answers.q6,
      promiseAccepted: true,
      signature: 'Dhanushka ❤️',
      timestamp: Date.now(),
    };

    // Save locally
    try {
      const existingStr = localStorage.getItem('dhanushka_responses') || '[]';
      const existing = JSON.parse(existingStr);
      existing.unshift(payload);
      localStorage.setItem('dhanushka_responses', JSON.stringify(existing));
    } catch (err) {
      console.warn('LocalStorage save error', err);
    }

    // Call backend endpoint
    try {
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.warn('Backend send email call completed locally');
    }

    setCurrentStep(8); // Complete
    setTimeout(() => {
      onComplete(answers);
    }, 2500);
  };

  const isStepValid = () => {
    // Always return true so user can navigate smoothly through all questions
    return true;
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden z-10 px-4 py-8">
      {/* STEP 0: INTRO */}
      <AnimatePresence>
        {currentStep === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full max-w-lg glass-panel-dark p-8 sm:p-12 rounded-3xl text-center space-y-6 border border-white/20 shadow-2xl"
          >
            <div className="inline-flex p-4 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30">
              <Heart className="w-10 h-10 fill-pink-400 text-pink-300 animate-bounce" />
            </div>

            <h2 className="font-script text-5xl sm:text-6xl text-white gold-glow">
              Now... it's your turn. ❤️
            </h2>

            <p className="font-serif-title text-xl text-blue-200/90 leading-relaxed">
              Every answer you write... will safely reach my heart.
            </p>

            <button
              onClick={() => {
                soundEngine.playChime();
                setCurrentStep(1);
              }}
              className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-semibold shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto cursor-pointer"
            >
              <span>Begin Conversation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUESTIONNAIRE CARD (STEPS 1..6) */}
      {currentStep >= 1 && currentStep <= 6 && (
        <motion.div
          key={`step-${currentStep}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-xl glass-panel-dark p-6 sm:p-10 rounded-3xl border border-white/20 shadow-2xl relative"
        >
          {/* Progress Bar */}
          <div className="w-full bg-white/10 h-2 rounded-full mb-8 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / 6) * 100}%` }}
              className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-400"
            />
          </div>

          <div className="flex justify-between items-center text-xs text-white/60 mb-4 uppercase tracking-widest font-semibold">
            <span>Question {currentStep} of 6</span>
            <span>Conversation with Heart</span>
          </div>

          {/* QUESTION 1 */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h3 className="font-serif-title text-2xl sm:text-3xl text-white font-bold leading-snug">
                💙 Am I your... ❤️ Best Friend or 💖 Lifetime Friend?
              </h3>

              <div className="grid grid-cols-1 gap-3 pt-2">
                {['Best Friend', 'Lifetime Friend', 'Both ❤️'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleQ1Select(option)}
                    className={`p-4 rounded-2xl border transition-all text-left font-medium flex items-center justify-between cursor-pointer ${
                      answers.q1 === option
                        ? 'bg-pink-500/30 border-pink-400 text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]'
                        : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <span>{option}</span>
                    {answers.q1 === option && <CheckCircle2 className="w-5 h-5 text-pink-400" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUESTION 2 */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h3 className="font-serif-title text-2xl sm:text-3xl text-white font-bold leading-snug">
                🎬 Do you remember the movie you once said perfectly describes our friendship?
              </h3>

              <input
                type="text"
                value={answers.q2}
                onChange={(e) => handleInputChange('q2', e.target.value)}
                placeholder="Type the movie name..."
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50 transition-all"
                autoFocus
              />
            </div>
          )}

          {/* QUESTION 3 */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h3 className="font-serif-title text-2xl sm:text-3xl text-white font-bold leading-snug">
                😂 What's the funniest joke or moment we've ever shared in our chats?
              </h3>

              <textarea
                value={answers.q3}
                onChange={(e) => handleInputChange('q3', e.target.value)}
                placeholder="Come on... Don't say 'I forgot.' 😜"
                rows={4}
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50 transition-all resize-none"
                autoFocus
              />
            </div>
          )}

          {/* QUESTION 4 */}
          {currentStep === 4 && (
            <div className="space-y-6 relative">
              <h3 className="font-serif-title text-2xl sm:text-3xl text-white font-bold leading-snug">
                🎤 If I sang a song just for you... Which song would you want me to sing?
              </h3>

              {/* Floating music note particles */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {musicNotes.map((note) => (
                  <motion.div
                    key={note.id}
                    initial={{ y: 50, opacity: 1, scale: 0.5 }}
                    animate={{ y: -100, opacity: 0, scale: 1.2 }}
                    transition={{ duration: 1.8 }}
                    style={{ left: `${note.left}%` }}
                    className="absolute text-pink-300"
                  >
                    <Music className="w-6 h-6" />
                  </motion.div>
                ))}
              </div>

              <input
                type="text"
                value={answers.q4}
                onChange={(e) => handleInputChange('q4', e.target.value)}
                placeholder="Type the song name..."
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50 transition-all"
                autoFocus
              />
            </div>
          )}

          {/* QUESTION 5 */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <h3 className="font-serif-title text-2xl sm:text-3xl text-white font-bold leading-snug">
                💌 What's one thing you've always wanted to tell me but never got the chance to say?
              </h3>

              <textarea
                value={answers.q5}
                onChange={(e) => handleInputChange('q5', e.target.value)}
                placeholder="Write from your heart..."
                rows={4}
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50 transition-all resize-none"
                autoFocus
              />
            </div>
          )}

          {/* QUESTION 6 — FINAL DRAMATIC LEAD-IN */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div className="p-3 bg-pink-500/20 rounded-full w-fit text-pink-300 border border-pink-400/30 mb-2">
                <Sparkles className="w-6 h-6" />
              </div>

              <h3 className="font-serif-title text-2xl sm:text-3xl text-amber-200 font-bold leading-snug">
                One last question... Please answer this one from your heart. ❤️
              </h3>

              <p className="text-sm text-white/80 leading-relaxed font-sans-body">
                This question has always been in my heart... Tell me honestly... What kind of person am I in your eyes? Do you think I'm a good person? Why do you feel that way?
              </p>

              <textarea
                value={answers.q6}
                onChange={(e) => handleInputChange('q6', e.target.value)}
                placeholder="Share your honest thoughts..."
                rows={5}
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition-all resize-none"
                autoFocus
              />

              <p className="text-xs text-white/50 italic">
                There are no right or wrong answers. I only want to know what your heart truly thinks about me. ❤️
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8 pt-4 border-t border-white/10">
            {currentStep > 1 ? (
              <button
                onClick={prevStep}
                className="px-5 py-2.5 rounded-full bg-white/10 text-white/80 hover:bg-white/20 transition-all text-sm font-medium flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={nextStep}
              disabled={!isStepValid()}
              className={`px-7 py-3 rounded-full text-white font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                isStepValid()
                  ? 'bg-gradient-to-r from-pink-500 to-blue-500 shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:scale-105 active:scale-95'
                  : 'bg-white/20 opacity-50 cursor-not-allowed'
              }`}
            >
              <span>{currentStep === 6 ? 'Submit Answers ❤️' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {/* SUBMITTING STAGE */}
      {currentStep === 7 && (
        <motion.div
          key="submitting"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md glass-panel-dark p-8 rounded-3xl text-center space-y-6 border border-white/20 shadow-2xl"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="inline-block p-4 bg-pink-500/20 rounded-full border border-pink-400/40 text-pink-300"
          >
            <Send className="w-10 h-10" />
          </motion.div>

          <h3 className="font-script text-4xl text-white gold-glow">
            {submittingStatus}
          </h3>
        </motion.div>
      )}

      {/* COMPLETE STAGE */}
      {currentStep === 8 && (
        <motion.div
          key="complete"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg glass-panel-dark p-8 rounded-3xl text-center space-y-6 border border-emerald-400/40 shadow-2xl"
        >
          <div className="inline-block p-4 bg-emerald-500/20 rounded-full border border-emerald-400/40 text-emerald-300">
            <CheckCircle2 className="w-12 h-12 animate-bounce" />
          </div>

          <h2 className="font-script text-5xl text-emerald-200 gold-glow">
            Delivered ❤️
          </h2>

          <p className="font-serif-title text-xl text-white/90">
            💚 Your memories have safely reached my heart. Thank you... ❤️
          </p>
        </motion.div>
      )}
    </div>
  );
};
