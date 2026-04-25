import { Track } from '../types';
import { GlitchText } from './GlitchText';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'GLITCH_WALKER_V.1',
    artist: 'NEURAL_LINK_STATION',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop',
  },
  {
    id: '2',
    title: 'VOID_RESONANCE',
    artist: 'CYBER_PUNK_X',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&h=400&fit=crop',
  },
  {
    id: '3',
    title: 'SILICON_DREAMS_2077',
    artist: 'DATA_MINER',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=400&fit=crop',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    const nextIndex = (currentTrackIndex + 1) % DUMMY_TRACKS.length;
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  };

  const skipBack = () => {
    const prevIndex = (currentTrackIndex - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length;
    setCurrentTrackIndex(prevIndex);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play();
    }
  }, [currentTrackIndex, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const val = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(val) ? 0 : val);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', skipForward);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', skipForward);
    };
  }, [currentTrackIndex]);

  return (
    <div className="w-full max-w-md bg-black/60 border-l-2 border-[#ff00ff] p-6 backdrop-blur-md relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-2 opacity-10">
        <Music size={120} className="text-[#ff00ff]" />
      </div>

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex gap-4 items-center">
          <div className="relative w-24 h-24 overflow-hidden border border-[#ff00ff]/50">
            <motion.img 
              animate={{
                scale: isPlaying ? [1, 1.05, 1] : 1,
                rotate: isPlaying ? [0, 1, -1, 0] : 0,
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              src={currentTrack.cover} 
              alt={currentTrack.title}
              className="w-full h-full object-cover grayscale contrast-125"
            />
            {isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-full h-[2px] bg-[#ff00ff] opacity-50 animate-pulse translate-y-[-10px]" />
                <div className="w-full h-[2px] bg-[#00ffff] opacity-50 animate-pulse translate-y-[10px]" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-[#00ffff] tracking-[0.2em] mb-1">NOW_TRANSMITTING...</p>
            <GlitchText text={currentTrack.title} className="text-xl font-bold truncate block" />
            <p className="text-xs text-white/50 truncate font-mono uppercase mt-1">{currentTrack.artist}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="relative h-1 bg-white/10 w-full overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
            <div className="absolute top-0 left-0 w-full h-full flex justify-between px-2 pointer-events-none">
                {Array.from({length: 10}).map((_, i) => (
                    <div key={i} className="w-[1px] h-full bg-white/20" />
                ))}
            </div>
          </div>

          <div className="flex justify-between items-center px-4">
            <button onClick={skipBack} className="text-white/40 hover:text-[#00ffff] transition-colors"><SkipBack size={24} /></button>
            <button 
                onClick={togglePlay} 
                className="w-12 h-12 rounded-full border-2 border-[#ff00ff] flex items-center justify-center text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black transition-all duration-300 shadow-[0_0_15px_#ff00ff44]"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={skipForward} className="text-white/40 hover:text-[#00ffff] transition-colors"><SkipForward size={24} /></button>
          </div>

          <div className="flex items-center gap-2 px-2 opacity-50">
            <Volume2 size={14} className="text-[#00ffff]" />
            <div className="flex-1 h-[2px] bg-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-2/3 bg-[#00ffff]" />
            </div>
            <span className="text-[8px] font-mono text-[#00ffff]">LINK_STABLE</span>
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={skipForward}
      />
      
      {/* Waveform Visualization Mock */}
      <div className="mt-6 flex items-end justify-between h-8 gap-[2px]">
        {Array.from({length: 40}).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: isPlaying ? [
                Math.random() * 100 + '%',
                Math.random() * 100 + '%',
                Math.random() * 100 + '%',
              ] : '10%'
            }}
            transition={{
              repeat: Infinity,
              duration: 0.2 + Math.random() * 0.3,
            }}
            className={`flex-1 ${i % 2 === 0 ? 'bg-[#ff00ff]' : 'bg-[#00ffff]'} opacity-40`}
          />
        ))}
      </div>
    </div>
  );
};
