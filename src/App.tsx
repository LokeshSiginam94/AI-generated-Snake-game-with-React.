/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2 } from 'lucide-react';

export default function App() {
    const [score, setScore] = useState(0);

    return (
        <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-fuchsia-500/30 flex flex-col items-center py-8 px-4 relative overflow-hidden">
            {/* Background ambient glow */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-[100px] pointer-events-none" />

            <header className="mb-8 text-center z-10 flex flex-col items-center">
                <div className="flex items-center justify-center gap-4 mb-6">
                    <Gamepad2 className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                    <div className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-8 py-2 shadow-[0_0_20px_rgba(217,70,239,0.4)] flex items-center justify-center rounded-sm">
                        <h1 className="text-3xl md:text-4xl font-black italic tracking-widest text-white drop-shadow-lg">
                            NEON SNAKE
                        </h1>
                    </div>
                </div>
                
                {/* Professional Score Board */}
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-lime-400 to-cyan-500 rounded-full blur opacity-40 group-hover:opacity-60 transition duration-200"></div>
                    <div className="relative flex items-center gap-6 px-8 py-2 bg-zinc-950 border border-zinc-800 rounded-full shadow-inner">
                        <span className="text-zinc-500 font-mono text-sm tracking-[0.2em] uppercase font-bold">Score</span>
                        <span className="text-lime-400 font-mono font-bold text-3xl drop-shadow-[0_0_10px_rgba(163,230,53,0.8)]">
                            {score.toString().padStart(4, '0')}
                        </span>
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full flex flex-col items-center justify-center gap-8 z-10">
                <SnakeGame onScoreChange={setScore} />
                <MusicPlayer />
            </main>

            <footer className="mt-8 text-zinc-600 text-xs text-center z-10">
                <p>Use Arrow Keys or WASD to move. Space to pause.</p>
            </footer>
        </div>
    );
}
