import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 120;

const generateFood = (currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
        newFood = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        };
        if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
            break;
        }
    }
    return newFood;
};

interface SnakeGameProps {
    onScoreChange: (score: number) => void;
}

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [direction, setDirection] = useState(INITIAL_DIRECTION);
    const [food, setFood] = useState({ x: 5, y: 5 });
    const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [score, setScore] = useState(0);

    useEffect(() => {
        onScoreChange(score);
    }, [score, onScoreChange]);

    const directionRef = useRef(direction);
    const nextDirectionRef = useRef(direction);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Prevent default scrolling for arrow keys and space
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
                e.preventDefault();
            }

            if (e.key === ' ') {
                if (gameOver) {
                    resetGame();
                } else {
                    setIsPaused(p => !p);
                }
                return;
            }

            const currentDir = directionRef.current;
            switch(e.key) {
                case 'ArrowUp':
                case 'w':
                case 'W':
                    if (currentDir.y === 0) nextDirectionRef.current = { x: 0, y: -1 };
                    break;
                case 'ArrowDown':
                case 's':
                case 'S':
                    if (currentDir.y === 0) nextDirectionRef.current = { x: 0, y: 1 };
                    break;
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    if (currentDir.x === 0) nextDirectionRef.current = { x: -1, y: 0 };
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    if (currentDir.x === 0) nextDirectionRef.current = { x: 1, y: 0 };
                    break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [gameOver]);

    const resetGame = () => {
        setSnake(INITIAL_SNAKE);
        setDirection(INITIAL_DIRECTION);
        directionRef.current = INITIAL_DIRECTION;
        nextDirectionRef.current = INITIAL_DIRECTION;
        setFood(generateFood(INITIAL_SNAKE));
        setGameOver(false);
        setIsPaused(false);
        setScore(0);
    };

    useEffect(() => {
        if (gameOver || isPaused) return;

        const moveSnake = () => {
            setSnake(prev => {
                const currentDir = nextDirectionRef.current;
                directionRef.current = currentDir;
                setDirection(currentDir);

                const head = prev[0];
                const newHead = { x: head.x + currentDir.x, y: head.y + currentDir.y };

                // Check collision with walls
                if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
                    setGameOver(true);
                    return prev;
                }

                // Check collision with self
                if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
                    setGameOver(true);
                    return prev;
                }

                const newSnake = [newHead, ...prev];

                // Check food
                if (newHead.x === food.x && newHead.y === food.y) {
                    setScore(s => s + 10);
                    setFood(generateFood(newSnake));
                } else {
                    newSnake.pop();
                }

                return newSnake;
            });
        };

        const interval = setInterval(moveSnake, GAME_SPEED);
        return () => clearInterval(interval);
    }, [food, gameOver, isPaused]);

    return (
        <div className="relative w-full max-w-md aspect-square bg-zinc-950/80 border border-dotted border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.2)] overflow-hidden backdrop-blur-sm">
            {/* Grid lines */}
            <div className="absolute inset-0 opacity-10"
                 style={{
                     backgroundImage: 'linear-gradient(to right, #06b6d4 1px, transparent 1px), linear-gradient(to bottom, #06b6d4 1px, transparent 1px)',
                     backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%`
                 }}
            />

            {/* Game Entities */}
            <div className="absolute inset-0">
                {snake.map((segment, i) => (
                    <div
                        key={i}
                        className={`absolute ${i === 0 ? 'bg-cyan-400 z-10' : 'bg-cyan-500/80'} shadow-[0_0_10px_rgba(34,211,238,0.8)]`}
                        style={{
                            left: `${(segment.x / GRID_SIZE) * 100}%`,
                            top: `${(segment.y / GRID_SIZE) * 100}%`,
                            width: `${100 / GRID_SIZE}%`,
                            height: `${100 / GRID_SIZE}%`,
                            borderRadius: i === 0 ? '4px' : '2px',
                            transform: 'scale(0.9)'
                        }}
                    />
                ))}
                <div
                    className="absolute bg-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.9)] rounded-full animate-pulse"
                    style={{
                        left: `${(food.x / GRID_SIZE) * 100}%`,
                        top: `${(food.y / GRID_SIZE) * 100}%`,
                        width: `${100 / GRID_SIZE}%`,
                        height: `${100 / GRID_SIZE}%`,
                        transform: 'scale(0.8)'
                    }}
                />
            </div>

            {/* Overlays */}
            {gameOver && (
                <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 p-6">
                    <div className="border-2 border-dashed border-indigo-400 p-8 flex flex-col items-center justify-center w-full max-w-[85%] bg-black/40 backdrop-blur-sm">
                        <h2 className="text-4xl font-black text-fuchsia-500 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)] mb-6 tracking-widest">GAME OVER</h2>
                        <p className="text-cyan-400 mb-8 font-mono text-2xl font-bold glitch tracking-widest" data-text={`FINAL SCORE: ${score}`}>FINAL SCORE: {score}</p>
                        <button
                            onClick={resetGame}
                            className="px-6 py-2 bg-transparent border-2 border-cyan-400 text-cyan-400 rounded hover:bg-cyan-400 hover:text-black transition-all shadow-[0_0_15px_rgba(34,211,238,0.5)] hover:shadow-[0_0_25px_rgba(34,211,238,0.8)] font-bold tracking-wider cursor-pointer"
                        >
                            PLAY AGAIN
                        </button>
                    </div>
                </div>
            )}

            {isPaused && !gameOver && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 backdrop-blur-sm">
                    <h2 className="text-3xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] tracking-widest">PAUSED</h2>
                </div>
            )}
        </div>
    );
}
