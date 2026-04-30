import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-4 gap-8 overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-fuchsia-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      {/* Main Content */}
      <div className="flex flex-col xl:flex-row items-center gap-12 xl:gap-24 relative z-10 w-full max-w-6xl justify-center">
        
        {/* Game Area */}
        <div className="flex-1 flex justify-center">
          <SnakeGame />
        </div>

        {/* Music Player Area */}
        <div className="flex-shrink-0 w-full max-w-sm flex flex-col gap-4 xl:mt-0 items-center xl:items-start">
          <h1 className="text-4xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)] mb-4 uppercase shrink-0 text-center xl:text-left w-full hidden xl:block">
            Neon<br/>Synth<br/>Snake
          </h1>
          <h1 className="text-4xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)] mb-2 uppercase shrink-0 text-center block xl:hidden">
            Neon Synth Snake
          </h1>
          <MusicPlayer />
        </div>

      </div>
      
    </div>
  );
}
