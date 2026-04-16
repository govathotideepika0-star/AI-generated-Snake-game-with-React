import SnakeGame from './components/SnakeGame';
import PlayerBar from './components/PlayerBar';
import Queue from './components/Queue';
import GlitchText from './components/GlitchText';
import { motion } from 'motion/react';
import { MusicProvider } from './MusicContext';

export default function App() {
  return (
    <MusicProvider>
      <div className="h-screen w-screen flex flex-col relative overflow-hidden">
        {/* CRT Effects */}
        <div className="crt-overlay" />
        
        <header className="h-[60px] px-10 flex items-center justify-between border-bottom border-white/5 bg-black/20 relative z-20">
          <div className="flex items-center gap-3 font-extrabold tracking-[2px] text-lg uppercase">
            <div className="w-6 h-6 bg-neon-cyan rounded shadow-[0_0_10px_#00f3ff]" />
            <span>NeoPulse</span>
          </div>
          <div className="font-mono text-[0.8rem] opacity-70">
            SYSTEM READY // V2.0.4
          </div>
        </header>

        <main className="flex-1 grid grid-cols-[280px_1fr_280px] gap-5 px-10 py-6 items-center relative z-20">
          {/* Left Panel: Playlist */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Queue />
          </motion.div>

          {/* Center: Snake Game */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center"
          >
            <SnakeGame />
          </motion.div>

          {/* Right Panel: Performance */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="panel h-[500px]"
          >
            <div className="panel-title text-neon-magenta">Performance</div>
            <div className="mt-10 space-y-6">
              <div>
                <div className="text-[0.7rem] mb-2 opacity-60 uppercase tracking-wider">Speed Multiplier</div>
                <div className="font-mono text-2xl text-neon-magenta">2.4x</div>
              </div>
              <div>
                <div className="text-[0.7rem] mb-2 opacity-60 uppercase tracking-wider">Apples Collected</div>
                <div className="font-mono text-2xl text-neon-cyan">24</div>
              </div>
              <div>
                <div className="text-[0.7rem] mb-2 opacity-60 uppercase tracking-wider">Survival Time</div>
                <div className="font-mono text-2xl text-white">03:42</div>
              </div>
            </div>
          </motion.div>
        </main>

        <PlayerBar />
      </div>
    </MusicProvider>
  );
}
