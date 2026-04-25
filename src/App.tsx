import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { GlitchText } from './components/GlitchText';
import { Terminal, Activity, Zap, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background FX */}
      <div className="noise-bg" />
      <div className="scanline" />
      <div className="crt-overlay" />
      
      {/* HUD Elements */}
      <div className="fixed top-0 left-0 w-full p-4 flex justify-between items-start z-50 pointer-events-none">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-[#00ffff] font-mono text-[10px]">
            <Terminal size={14} />
            <span>SYSTEM_OVERRIDE_V.4.2</span>
          </div>
          <div className="flex items-center gap-2 text-white/30 font-mono text-[8px]">
            <Activity size={12} />
            <span>ENCRYPTED_LINK_ACTIVE</span>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-[#ff00ff] font-mono text-[10px] tracking-widest flex items-center justify-end gap-2">
            <span>MEM_BUFFER: [OK]</span>
            <Cpu size={14} />
          </div>
          <p className="text-white/20 text-[8px] font-mono">NODE_AIS_RUN://CLOUD_7</p>
        </div>
      </div>

      {/* Main Layout */}
      <main className="z-10 relative flex flex-col md:flex-row items-center justify-center gap-12 max-w-7xl w-full">
        <div className="flex flex-col gap-8 w-full md:w-auto">
          <div className="text-center md:text-left mb-6">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <GlitchText text="NEON_SNAKE" className="text-5xl md:text-7xl font-bold tracking-tighter" />
            </motion.div>
            <p className="text-[#00ffff]/60 text-xs mt-2 font-mono uppercase tracking-[0.3em]">Kinetic_Growth_Protocol</p>
          </div>

          <SnakeGame />
        </div>

        <div className="flex flex-col gap-6 w-full max-w-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[10px] text-white/40 flex items-center gap-1 uppercase tracking-widest">
              <Zap size={12} className="text-[#ff00ff]" />
              Interface_Audio
            </span>
            <span className="text-[10px] text-[#00ffff] font-mono">00:00:27:14</span>
          </div>
          
          <MusicPlayer />
          
          <div className="grid grid-cols-2 gap-4 mt-4">
             <div className="p-3 border border-white/5 bg-white/[0.02]">
                <p className="text-[8px] text-white/30 mb-1">DATA_STREAM</p>
                <div className="h-1 bg-white/10 w-full overflow-hidden">
                   <motion.div 
                    animate={{ x: [-40, 100] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-10 h-full bg-[#00ffff]/30"
                   />
                </div>
             </div>
             <div className="p-3 border border-white/5 bg-white/[0.02]">
                <p className="text-[8px] text-white/30 mb-1">LOCAL_SYNC</p>
                <div className="h-1 bg-white/10 w-full overflow-hidden">
                   <motion.div 
                    animate={{ scaleX: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="w-full h-full bg-[#ff00ff]/30 origin-left"
                   />
                </div>
             </div>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="fixed bottom-0 left-0 w-full p-4 flex justify-center z-50 pointer-events-none opacity-20">
         <p className="text-[8px] font-mono tracking-[0.5em]">DO_NOT_RESTART_THE_STATION // SILICON_VALLEY_2026</p>
      </footer>
    </div>
  );
}
