import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
    { id: 1, title: 'Neon Grid Runner', artist: 'AI Synth', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { id: 2, title: 'Cybernetic Pulse', artist: 'AI Synth', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { id: 3, title: 'Digital Horizon', artist: 'AI Synth', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);
    const [isMuted, setIsMuted] = useState(false);
    const [progress, setProgress] = useState(0);
    const audioRef = useRef<HTMLAudioElement>(null);

    const currentTrack = TRACKS[currentTrackIndex];

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = isMuted ? 0 : volume;
        }
    }, [volume, isMuted]);

    useEffect(() => {
        if (isPlaying && audioRef.current) {
            audioRef.current.play().catch(e => {
                console.error("Audio play failed:", e);
                setIsPlaying(false);
            });
        } else if (!isPlaying && audioRef.current) {
            audioRef.current.pause();
        }
    }, [isPlaying, currentTrackIndex]);

    const togglePlay = () => setIsPlaying(!isPlaying);

    const nextTrack = () => {
        setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
        setIsPlaying(true);
    };

    const prevTrack = () => {
        setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
        setIsPlaying(true);
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const current = audioRef.current.currentTime;
            const duration = audioRef.current.duration;
            if (duration) {
                setProgress((current / duration) * 100);
            }
        }
    };

    const handleTrackEnd = () => {
        nextTrack();
    };

    return (
        <div className="w-full max-w-md bg-zinc-900/80 border border-fuchsia-500/30 rounded-xl p-4 backdrop-blur-md shadow-[0_0_20px_rgba(217,70,239,0.15)]">
            <audio
                ref={audioRef}
                src={currentTrack.url}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleTrackEnd}
            />

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 flex items-center justify-center shadow-[0_0_10px_rgba(217,70,239,0.5)] flex-shrink-0">
                        <Music className="w-5 h-5 text-white" />
                    </div>
                    <div className="truncate">
                        <h3 className="text-fuchsia-400 font-bold truncate text-sm drop-shadow-[0_0_5px_rgba(217,70,239,0.5)]">{currentTrack.title}</h3>
                        <p className="text-zinc-400 text-xs truncate">{currentTrack.artist}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={() => setIsMuted(!isMuted)} className="text-zinc-400 hover:text-cyan-400 transition-colors cursor-pointer">
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={isMuted ? 0 : volume}
                        onChange={(e) => {
                            setVolume(parseFloat(e.target.value));
                            setIsMuted(false);
                        }}
                        className="w-16 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-zinc-800 rounded-full mb-4 overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6">
                <button onClick={prevTrack} className="text-zinc-300 hover:text-cyan-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] cursor-pointer">
                    <SkipBack className="w-6 h-6" />
                </button>
                <button
                    onClick={togglePlay}
                    className="w-12 h-12 rounded-full bg-zinc-800 border border-cyan-400/50 flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-zinc-900 transition-all shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] cursor-pointer"
                >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                </button>
                <button onClick={nextTrack} className="text-zinc-300 hover:text-fuchsia-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(217,70,239,0.8)] cursor-pointer">
                    <SkipForward className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
}
