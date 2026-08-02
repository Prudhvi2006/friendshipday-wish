import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  RefreshCw,
  MessageSquare,
  Heart,
  Clock,
  Smartphone,
  Sparkles,
  CheckCircle2,
  Trash2,
  Globe2,
  Copy,
  Check,
  Bell,
  ExternalLink,
} from 'lucide-react';
import {
  ResponsePayload,
  fetchRealtimeResponses,
  clearRealtimeResponses,
  NTFY_TOPIC_URL,
} from '../services/realtimeSync';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResponseHistoryModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [responses, setResponses] = useState<ResponsePayload[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [confirmClear, setConfirmClear] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [syncSource, setSyncSource] = useState<string>('cloud');
  const [lastSyncedTime, setLastSyncedTime] = useState<string>('');
  const pollTimerRef = useRef<number | null>(null);

  const loadResponses = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const result = await fetchRealtimeResponses();
      setResponses(result.responses);
      setSyncSource(result.source);
      setLastSyncedTime(new Date().toLocaleTimeString());
    } catch (e) {
      console.warn('Realtime fetch failed', e);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await clearRealtimeResponses();
      setResponses([]);
      setConfirmClear(false);
    } catch (e) {
      console.warn('Error clearing history', e);
    }
  };

  const handleCopyAll = () => {
    if (responses.length === 0) return;
    const latest = responses[0];
    const text = [
      `💌 DHANUSHKA'S FRIENDSHIP DAY ANSWERS`,
      `Recorded: ${latest.date} at ${latest.time}`,
      `Device: ${latest.device || 'Mobile/Browser'}`,
      `---------------------------------------`,
      `Q1 (Relationship Tag): ${latest.q1 || 'N/A'}`,
      `Q2 (Movie Describing Friendship): ${latest.q2 || 'N/A'}`,
      `Q3 (Funniest Moment/Joke): ${latest.q3 || 'N/A'}`,
      `Q4 (Song to Sing): ${latest.q4 || 'N/A'}`,
      `Q5 (Unsaid Feeling): ${latest.q5 || 'N/A'}`,
      `Q6 (Who am I in your eyes): "${latest.q6 || 'N/A'}"`,
      `Promise Accepted: ${latest.promiseAccepted ? 'YES' : 'NO'}`,
      `Digital Signature: ${latest.signature || 'Dhanushka'}`,
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  useEffect(() => {
    if (isOpen) {
      loadResponses(false);
      setConfirmClear(false);

      // Auto-poll in background every 6 seconds while open to receive real-time answers
      pollTimerRef.current = window.setInterval(() => {
        loadResponses(true);
      }, 6000);
    } else {
      if (pollTimerRef.current) {
        clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
    }

    return () => {
      if (pollTimerRef.current) {
        clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          className="relative w-full max-w-2xl max-h-[90vh] bg-slate-950/95 border border-pink-500/30 rounded-3xl p-5 sm:p-8 shadow-[0_0_60px_rgba(236,72,153,0.35)] flex flex-col text-white overflow-hidden"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30">
                <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="font-serif-title text-lg sm:text-2xl font-bold text-white flex items-center gap-2">
                  Dhanushka's Answer History 💌
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Real-Time Cloud Sync Live
                  </span>
                  {lastSyncedTime && (
                    <span className="text-[10px] text-white/40 hidden sm:inline">
                      Synced {lastSyncedTime}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {responses.length > 0 && !confirmClear && (
                <>
                  <button
                    onClick={handleCopyAll}
                    className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 border border-white/10 transition-all text-xs flex items-center gap-1.5 cursor-pointer"
                    title="Copy answers to clipboard"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="hidden sm:inline text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-pink-300" />
                        <span className="hidden sm:inline">Copy All</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setConfirmClear(true)}
                    className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-300 hover:text-white border border-red-500/30 transition-all text-xs flex items-center gap-1.5 cursor-pointer"
                    title="Clear Answer History"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Clear</span>
                  </button>
                </>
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
                onClick={() => loadResponses(false)}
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

          {/* Real-time Push Alert Banner */}
          <div className="my-3 p-2.5 sm:p-3 rounded-2xl bg-gradient-to-r from-pink-950/40 via-purple-950/40 to-slate-900 border border-pink-500/25 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-pink-200">
              <Bell className="w-4 h-4 text-pink-400 shrink-0 animate-bounce" />
              <span>
                Want instant alerts on your phone when she submits?
              </span>
            </div>
            <a
              href={NTFY_TOPIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-full bg-pink-500/30 hover:bg-pink-500 text-pink-200 hover:text-white border border-pink-400/40 font-medium shrink-0 flex items-center gap-1 transition-all"
            >
              <span>Live Alerts Feed</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto py-2 pr-1 space-y-5">
            {responses.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <Heart className="w-12 h-12 text-pink-400/40 mx-auto animate-pulse" />
                <p className="font-serif-title text-lg text-white/80">
                  Waiting for Dhanushka's response...
                </p>
                <p className="text-xs text-white/60 max-w-md mx-auto leading-relaxed">
                  As soon as Dhanushka answers the 6 questions on Page 3 from her phone or computer, her answers will show up right here in real time on any device! ❤️
                </p>
              </div>
            ) : (
              responses.map((resp, idx) => (
                <div
                  key={resp.id || idx}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4 hover:border-pink-500/40 transition-all shadow-lg"
                >
                  {/* Meta Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-pink-300/80 border-b border-white/10 pb-3">
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      {resp.date || 'Today'} {resp.time ? `at ${resp.time}` : ''}
                    </span>
                    <div className="flex items-center gap-2">
                      {resp.device && (
                        <span className="flex items-center gap-1 font-mono opacity-80">
                          <Smartphone className="w-3.5 h-3.5" />
                          {resp.device}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-bold">
                        #{idx + 1}
                      </span>
                    </div>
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
                      <div className="bg-gradient-to-r from-pink-950/50 to-purple-950/50 p-4 rounded-xl border border-pink-500/40">
                        <p className="text-xs font-semibold text-amber-300 flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          Q6. What kind of person am I in your eyes?
                        </p>
                        <p className="text-pink-100 font-serif-title text-base mt-1.5 italic whitespace-pre-wrap leading-relaxed">
                          "{resp.q6}"
                        </p>
                      </div>
                    )}

                    {resp.promiseAccepted !== undefined && (
                      <div className="flex items-center justify-between pt-2 text-xs border-t border-white/5">
                        <span className="flex items-center gap-1 text-emerald-300 font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          Promises Accepted
                        </span>
                        {resp.signature && (
                          <span className="font-script text-xl text-pink-300 font-bold">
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
          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
            <span className="flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-pink-400" />
              Synced across cloud, server &amp; mobile
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-medium transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
