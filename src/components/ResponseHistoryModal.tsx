import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, RefreshCw, MessageSquare, Heart, Clock, Smartphone, Sparkles, CheckCircle2, Trash2 } from 'lucide-react';

interface ResponseData {
  id: string;
  name: string;
  date: string;
  time: string;
  browser?: string;
  device?: string;
  location?: string;
  q1?: string;
  q2?: string;
  q3?: string;
  q4?: string;
  q5?: string;
  q6?: string;
  promiseAccepted?: boolean;
  signature?: string;
  timestamp?: number;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResponseHistoryModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [responses, setResponses] = useState<ResponseData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [confirmClear, setConfirmClear] = useState<boolean>(false);

  const fetchResponses = async () => {
    setLoading(true);
    let combined: ResponseData[] = [];

    // 1. Get from localStorage
    try {
      const localStr = localStorage.getItem('dhanushka_responses');
      if (localStr) {
        const parsed = JSON.parse(localStr);
        if (Array.isArray(parsed)) {
          combined = [...parsed];
        }
      }
    } catch (e) {
      console.warn('Error reading local responses', e);
    }

    // 2. Fetch from backend server
    try {
      const res = await fetch('/api/responses');
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.responses)) {
          // Merge by ID to avoid duplicates
          const existingIds = new Set(combined.map((r) => r.id));
          for (const item of data.responses) {
            if (!existingIds.has(item.id)) {
              combined.push(item);
            }
          }
        }
      }
    } catch (e) {
      console.warn('Backend server offline or unreachable', e);
    }

    // Sort by timestamp descending
    combined.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    setResponses(combined);
    setLoading(false);
  };

  const handleClearHistory = async () => {
    try {
      // Clear localStorage
      localStorage.removeItem('dhanushka_responses');
    } catch (e) {
      console.warn('Error clearing localStorage', e);
    }

    // Try clearing backend server
    try {
      await fetch('/api/responses/clear', { method: 'POST' });
    } catch (e) {
      console.warn('Server clear call bypassed');
    }

    setResponses([]);
    setConfirmClear(false);
  };

  useEffect(() => {
    if (isOpen) {
      fetchResponses();
      setConfirmClear(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl max-h-[85vh] bg-slate-900/95 border border-pink-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(236,72,153,0.3)] flex flex-col text-white overflow-hidden"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  Dhanushka's Answer History 💌
                </h3>
                <p className="text-xs text-pink-200/70 font-sans-body">
                  All recorded questionnaire responses &amp; memories
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {responses.length > 0 && !confirmClear && (
                <button
                  onClick={() => setConfirmClear(true)}
                  className="px-3 py-1.5 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-300 hover:text-white border border-red-500/30 transition-all text-xs flex items-center gap-1.5 cursor-pointer"
                  title="Clear Answer History"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Clear History</span>
                </button>
              )}

              {confirmClear && (
                <div className="flex items-center gap-1.5 bg-red-950/80 p-1 rounded-full border border-red-500/50 animate-pulse">
                  <span className="text-[11px] text-red-200 px-2 font-medium">Clear all?</span>
                  <button
                    onClick={handleClearHistory}
                    className="px-2.5 py-1 rounded-full bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold cursor-pointer transition-all"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => setConfirmClear(false)}
                    className="px-2 py-1 rounded-full bg-white/20 hover:bg-white/30 text-white text-[11px] cursor-pointer transition-all"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <button
                onClick={fetchResponses}
                disabled={loading}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white/80 cursor-pointer"
                title="Refresh Answers"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-rose-500/30 transition-all text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto py-4 pr-1 space-y-6">
            {responses.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <Heart className="w-12 h-12 text-pink-400/40 mx-auto animate-pulse" />
                <p className="font-serif-title text-lg text-white/70">
                  No responses recorded yet.
                </p>
                <p className="text-xs text-white/50 max-w-sm mx-auto">
                  As soon as Dhanushka completes the questionnaire on Page 3, her answers will automatically appear right here! ❤️
                </p>
              </div>
            ) : (
              responses.map((resp, idx) => (
                <div
                  key={resp.id || idx}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 hover:border-pink-500/40 transition-all shadow-lg"
                >
                  {/* Meta Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-pink-300/80 border-b border-white/10 pb-3">
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      {resp.date || 'Today'} {resp.time ? `at ${resp.time}` : ''}
                    </span>
                    {resp.device && (
                      <span className="flex items-center gap-1 font-mono opacity-80">
                        <Smartphone className="w-3.5 h-3.5" />
                        {resp.device}
                      </span>
                    )}
                  </div>

                  {/* Questions Grid */}
                  <div className="space-y-3 font-sans-body text-sm">
                    {resp.q1 && (
                      <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                        <p className="text-xs font-semibold text-pink-300">Q1. Relationship Tag:</p>
                        <p className="text-white font-medium mt-0.5">{resp.q1}</p>
                      </div>
                    )}

                    {resp.q2 && (
                      <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                        <p className="text-xs font-semibold text-pink-300">Q2. Movie describing friendship:</p>
                        <p className="text-white font-medium mt-0.5">{resp.q2}</p>
                      </div>
                    )}

                    {resp.q3 && (
                      <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                        <p className="text-xs font-semibold text-pink-300">Q3. Funniest chat joke / moment:</p>
                        <p className="text-white font-medium mt-0.5 whitespace-pre-wrap">{resp.q3}</p>
                      </div>
                    )}

                    {resp.q4 && (
                      <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                        <p className="text-xs font-semibold text-pink-300">Q4. Song to sing:</p>
                        <p className="text-white font-medium mt-0.5">{resp.q4}</p>
                      </div>
                    )}

                    {resp.q5 && (
                      <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                        <p className="text-xs font-semibold text-pink-300">Q5. Unsaid thought / feeling:</p>
                        <p className="text-white font-medium mt-0.5 whitespace-pre-wrap">{resp.q5}</p>
                      </div>
                    )}

                    {resp.q6 && (
                      <div className="bg-gradient-to-r from-pink-950/40 to-purple-950/40 p-3.5 rounded-xl border border-pink-500/30">
                        <p className="text-xs font-semibold text-amber-300 flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          Q6. What kind of person am I in your eyes?
                        </p>
                        <p className="text-pink-100 font-serif-title text-base mt-1 italic whitespace-pre-wrap">
                          "{resp.q6}"
                        </p>
                      </div>
                    )}

                    {resp.promiseAccepted !== undefined && (
                      <div className="flex items-center justify-between pt-2 text-xs">
                        <span className="flex items-center gap-1 text-emerald-300 font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          Promises Accepted
                        </span>
                        {resp.signature && (
                          <span className="font-script text-lg text-pink-300">
                            Signed: {resp.signature}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
            <span>Always stored securely in memory &amp; local storage</span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-medium transition-all cursor-pointer"
            >
              Close History
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
