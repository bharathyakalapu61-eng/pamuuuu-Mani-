import React, { useState, useEffect, useCallback } from 'react';

// Board size configuration
const GRID_SIZE = 20;
const CELL_SIZE = 20; // 20px per cell
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

const getCenter = (): Point => ({ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) });
const randomPoint = (): Point => ({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([getCenter()]);
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 0, y: -1 });
  const [food, setFood] = useState<Point>(randomPoint());
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);

  // High score
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('snakeHighScore') || '0', 10);
  });

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snakeHighScore', score.toString());
    }
  }, [score, highScore]);

  // Handle keyboard inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent unneeded scrolling
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && gameOver) {
        resetGame();
        return;
      }
      if (e.key === ' ' && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (isPaused || gameOver) return;

      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setNextDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y !== -1) setNextDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x !== 1) setNextDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x !== -1) setNextDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isPaused, gameOver]);

  // Main game loop
  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { x: head.x + nextDirection.x, y: head.y + nextDirection.y };
        setDirection(nextDirection);

        // Check Wall Collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check Self Collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check Food Collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          
          // Generate new food that's not on the snake
          let newFood = randomPoint();
          while (newSnake.some(s => s.x === newFood.x && s.y === newFood.y)) {
            newFood = randomPoint();
          }
          setFood(newFood);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10); // Increases speed every 50 points
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [nextDirection, food, isPaused, gameOver, score]);

  const resetGame = () => {
    setSnake([getCenter()]);
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setFood(randomPoint());
    setGameOver(false);
    setIsPaused(false);
    setScore(0);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Score Header */}
      <div className="flex justify-between w-full max-w-sm mb-4 px-2">
        <div className="text-cyan-400 font-mono text-xl drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
          SCORE: {score}
        </div>
        <div className="text-cyan-600 font-mono text-lg">
          HI: {highScore}
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="relative bg-slate-900 border-2 border-cyan-500/50 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(34,211,238,0.3)]"
        style={{ 
          width: GRID_SIZE * CELL_SIZE, 
          height: GRID_SIZE * CELL_SIZE 
        }}
      >
        {/* Render Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={index}
              className={`absolute transition-all duration-75 ease-linear rounded-sm ${
                isHead 
                ? 'bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,1)] z-10' 
                : 'bg-cyan-500/80 shadow-[0_0_5px_rgba(6,182,212,0.8)]'
              }`}
              style={{
                left: segment.x * CELL_SIZE,
                top: segment.y * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
              }}
            />
          );
        })}

        {/* Render Food */}
        <div
          className="absolute bg-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,1)] animate-pulse"
          style={{
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
          }}
        />

        {/* Overlay for Game Over / Paused */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center backdrop-blur-sm z-20">
            {gameOver ? (
              <>
                <h2 className="text-rose-500 font-bold text-3xl mb-2 drop-shadow-[0_0_10px_rgba(244,63,94,0.8)]">GAME OVER</h2>
                <button
                  onClick={resetGame}
                  className="px-6 py-2 mt-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-[0_0_15px_rgba(8,145,178,0.6)] transition-all"
                >
                  PLAY AGAIN
                </button>
              </>
            ) : (
              <>
                <h2 className="text-cyan-400 font-bold text-2xl mb-4 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse">PAUSED</h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-[0_0_15px_rgba(8,145,178,0.6)] transition-all"
                >
                  START
                </button>
              </>
            )}
            <div className="mt-6 text-slate-400 font-mono text-sm text-center">
              Press <span className="text-cyan-300">Space</span> to {gameOver ? 'Restart' : 'Play/Pause'}
              <br/>Use <span className="text-cyan-300">Arrows</span> to Move
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
