
import React, { useState, useRef, useEffect } from 'react';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3); // Lower default volume for soft music
  const [showControls, setShowControls] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <div className="fixed top-4 right-4 z-[60] flex flex-col items-end gap-2">
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/audio/2022/03/10/audio_c350f3810f.mp3"
        loop
      />
      
      <div className="flex items-center gap-2">
        {showControls && (
          <div className="animate-in slide-in-from-right-4 fade-in duration-300 bg-white/90 dark:bg-card-dark/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
            <span className="material-symbols-outlined text-slate-400 text-xl">volume_down</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <span className="material-symbols-outlined text-slate-400 text-xl">volume_up</span>
          </div>
        )}
        
        <button
          onClick={() => setShowControls(!showControls)}
          className={`size-12 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${
            showControls ? 'bg-primary text-white' : 'bg-white/80 dark:bg-card-dark/80 backdrop-blur-md text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-2xl">
            {showControls ? 'close' : 'music_note'}
          </span>
        </button>
      </div>

      <button
        onClick={togglePlay}
        className={`size-12 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${
          isPlaying ? 'bg-primary text-white' : 'bg-white/80 dark:bg-card-dark/80 backdrop-blur-md text-slate-400'
        }`}
      >
        <span className="material-symbols-outlined text-2xl">
          {isPlaying ? 'pause' : 'play_arrow'}
        </span>
      </button>
    </div>
  );
};

export default MusicPlayer;
