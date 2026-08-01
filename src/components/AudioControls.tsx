import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { soundEngine } from '../services/soundEngine';

export const AudioControls: React.FC = () => {
  const [muted, setMuted] = useState(soundEngine.getMuted());
  const [volume, setVolume] = useState(soundEngine.getVolume());
  const [showSlider, setShowSlider] = useState(false);

  useEffect(() => {
    soundEngine.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    soundEngine.setVolume(volume);
  }, [volume]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.playChime();
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <div 
        className="glass-pill px-3 py-2 rounded-full flex items-center gap-2 transition-all duration-300 hover:bg-white/20 shadow-lg cursor-pointer"
        onMouseEnter={() => setShowSlider(true)}
        onMouseLeave={() => setShowSlider(false)}
      >
        <button
          onClick={toggleMute}
          className="text-white/90 hover:text-white transition-colors focus:outline-none flex items-center gap-1.5"
          title={muted ? "Unmute Audio" : "Mute Audio"}
        >
          {muted ? (
            <VolumeX className="w-5 h-5 text-pink-400" />
          ) : (
            <Volume2 className="w-5 h-5 text-blue-400 animate-pulse" />
          )}
          
          {!muted && (
            <div className="flex items-center gap-0.5 h-3 px-1">
              <span className="w-0.5 h-full bg-blue-400 rounded-full animate-[bounce_1s_infinite_100ms]"></span>
              <span className="w-0.5 h-full bg-indigo-400 rounded-full animate-[bounce_1s_infinite_300ms]"></span>
              <span className="w-0.5 h-full bg-purple-400 rounded-full animate-[bounce_1s_infinite_200ms]"></span>
            </div>
          )}
        </button>

        {showSlider && (
          <div className="flex items-center gap-2 px-1 transition-all duration-300">
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-blue-400"
            />
            <Music className="w-3.5 h-3.5 text-white/60" />
          </div>
        )}
      </div>
    </div>
  );
};
