import { useEffect, useRef, useState, useCallback } from 'react';
import { Point, Direction, GameState } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';
import { motion } from 'motion/react';
import GlitchText from './GlitchText';

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: { x: 5, y: 5 },
    direction: INITIAL_DIRECTION,
    score: 0,
    isGameOver: false,
    isPaused: true,
  });

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState({
      snake: INITIAL_SNAKE,
      food: generateFood(INITIAL_SNAKE),
      direction: INITIAL_DIRECTION,
      score: 0,
      isGameOver: false,
      isPaused: false,
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (gameState.direction !== 'DOWN') setGameState(prev => ({ ...prev, direction: 'UP' }));
          break;
        case 'ArrowDown':
          if (gameState.direction !== 'UP') setGameState(prev => ({ ...prev, direction: 'DOWN' }));
          break;
        case 'ArrowLeft':
          if (gameState.direction !== 'RIGHT') setGameState(prev => ({ ...prev, direction: 'LEFT' }));
          break;
        case 'ArrowRight':
          if (gameState.direction !== 'LEFT') setGameState(prev => ({ ...prev, direction: 'RIGHT' }));
          break;
        case ' ':
          setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.direction]);

  useEffect(() => {
    if (gameState.isGameOver || gameState.isPaused) return;

    const moveSnake = () => {
      setGameState(prev => {
        const head = prev.snake[0];
        const newHead = { ...head };

        switch (prev.direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Check collisions
        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE ||
          prev.snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
        ) {
          return { ...prev, isGameOver: true };
        }

        const newSnake = [newHead, ...prev.snake];
        let newScore = prev.score;
        let newFood = prev.food;

        if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
          newScore += 10;
          newFood = generateFood(newSnake);
        } else {
          newSnake.pop();
        }

        return { ...prev, snake: newSnake, food: newFood, score: newScore };
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [gameState.isGameOver, gameState.isPaused, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    gameState.snake.forEach((segment, index) => {
      ctx.fillStyle = '#39ff14';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#39ff14';
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2);
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      gameState.food.x * cellSize + cellSize / 2,
      gameState.food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [gameState]);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="font-mono bg-black/40 px-6 py-2 rounded-full border border-white/10 flex gap-4 text-lg">
        <div>SCORE: <span className="text-neon-lime">{gameState.score.toString().padStart(4, '0')}</span></div>
        <div className="opacity-20">|</div>
        <div>HIGH: <span className="text-neon-magenta">4800</span></div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="border-2 border-neon-lime shadow-[0_0_20px_rgba(57,255,20,0.2)] rounded-lg bg-black"
        />
        
        {gameState.isPaused && !gameState.isGameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-lg">
            <button
              onClick={() => setGameState(prev => ({ ...prev, isPaused: false }))}
              className="px-6 py-3 border-2 border-neon-lime text-neon-lime font-mono tracking-[0.2em] hover:bg-neon-lime hover:text-black transition-all duration-300"
            >
              INITIALIZE_GAME
            </button>
          </div>
        )}

        {gameState.isGameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md gap-4 rounded-lg">
            <GlitchText text="GAME_OVER" className="text-4xl font-bold text-neon-magenta" />
            <button
              onClick={resetGame}
              className="px-6 py-3 border-2 border-neon-magenta text-neon-magenta font-mono tracking-[0.2em] hover:bg-neon-magenta hover:text-black transition-all duration-300"
            >
              REBOOT_SYSTEM
            </button>
          </div>
        )}
      </div>

      <div className="text-[0.7rem] uppercase tracking-[2px] opacity-40 font-mono">
        Use Arrow Keys to Navigate
      </div>
    </div>
  );
}
