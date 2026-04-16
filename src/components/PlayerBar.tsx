import { useMusic } from '../MusicContext';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { motion } from 'motion/react';

export default function PlayerBar() {
  const { currentTrack, isPlaying, togglePlay, skipForward, skipBack, progress, currentTime, duration } = useMusic();

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-[100px] bg-[#0a0a0f]/95 border-t border-white/10 flex items-center px-10 justify-between backdrop-blur-xl fixed bottom-0 left-0 w-full z-50">
      <div className="flex items-center gap-4 w-[280px]">
        <div className="w-14 h-14 bg-gradient-to-br from-neon-cyan to-neon-magenta rounded-lg shadow-[0_0_15px_rgba(0,243,255,0.3)] overflow-hidden">
          <img src={currentTrack.cover} alt="" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white truncate w-40">{currentTrack.title}</div>
          <div className="text-[0.75rem] opacity-50 text-white">{currentTrack.artist}</div>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <button onClick={skipBack} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-neon-cyan hover:text-neon-cyan transition-all">
          <SkipBack size={20} fill="currentColor" />
        </button>
        <button 
          onClick={togglePlay}
          className="w-[60px] h-[60px] rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={skipForward} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-neon-cyan hover:text-neon-cyan transition-all">
          <SkipForward size={20} fill="currentColor" />
        </button>
      </div>

      <div className="w-[280px] flex flex-col gap-2">
        <div className="h-1 w-full bg-white/10 rounded-full relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-cyan shadow-[0_0_10px_#00f3ff]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
        </div>
        <div className="flex justify-between text-[0.65rem] font-mono opacity-60">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}
