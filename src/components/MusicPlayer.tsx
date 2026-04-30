import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

const TRACKS = [
  {
    title: 'Neon Drive',
    artist: 'AI Generator Alpha',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    title: 'Cyber City',
    artist: 'AI Generator Beta',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    title: 'Synthwave Nights',
    artist: 'AI Generator Gamma',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100 || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="bg-slate-900 border border-fuchsia-500/50 shadow-[0_0_15px_rgba(217,70,239,0.4)] rounded-2xl p-6 w-full max-w-sm flex flex-col items-center gap-4">
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      {/* Track Info */}
      <div className="text-center w-full">
        <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-pink-600 drop-shadow-[0_0_8px_rgba(232,121,249,0.8)] truncate">
          {currentTrack.title}
        </h2>
        <p className="text-sm text-fuchsia-300/70 truncate">{currentTrack.artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-fuchsia-500 to-pink-500 transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-2">
        <button 
          onClick={handlePrev}
          className="text-fuchsia-400 hover:text-fuchsia-300 hover:drop-shadow-[0_0_8px_rgba(232,121,249,0.8)] transition-all"
        >
          <SkipBack size={24} />
        </button>
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(217,70,239,0.6)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)] transition-all"
        >
          {isPlaying ? <Pause size={28} /> : <Play size={28} className="translate-x-0.5" />}
        </button>
        <button 
          onClick={handleNext}
          className="text-fuchsia-400 hover:text-fuchsia-300 hover:drop-shadow-[0_0_8px_rgba(232,121,249,0.8)] transition-all"
        >
          <SkipForward size={24} />
        </button>
      </div>
    </div>
  );
}
