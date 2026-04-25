import { GameState, Point } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        return newFood;
      }
    }
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameState(GameState.PLAYING);
  };

  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Collision check
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameState(GameState.GAME_OVER);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food check
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (gameState !== GameState.PLAYING) return;

    const loop = (time: number) => {
      const speed = Math.max(50, 150 - Math.floor(score / 50) * 10);
      if (time - lastUpdateRef.current > speed) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState, moveSnake, score]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="relative flex flex-col items-center gap-4 p-6 border-2 border-dashed border-[#00ffff]/30 bg-black/50 backdrop-blur-sm self-center">
      <div className="flex justify-between w-full font-mono text-xs mb-2">
        <div className="text-[#00ffff]">SCORE: {score.toString().padStart(4, '0')}</div>
        <div className="text-[#ff00ff]">HI_SCORE: {highScore.toString().padStart(4, '0')}</div>
      </div>

      <div 
        className="relative border-2 border-[#00ffff] bg-[#0a0a0a]"
        style={{ 
          width: GRID_SIZE * 15, 
          height: GRID_SIZE * 15,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Render grid background */}
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
          <div key={i} className="border-[0.5px] border-white/5" />
        ))}

        {/* Render Food */}
        <div 
          className="absolute bg-[#00ff00] shadow-[0_0_10px_#00ff00]"
          style={{
            width: '15px',
            height: '15px',
            left: `${food.x * 15}px`,
            top: `${food.y * 15}px`,
          }}
        />

        {/* Render Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${segment.x}-${segment.y}-${i}`}
            className="absolute z-10"
            animate={{ 
              backgroundColor: i === 0 ? '#ff00ff' : '#00ffff',
              boxShadow: i === 0 ? '0 0 10px #ff00ff' : '0 0 5px #00ffff'
            }}
            style={{
              width: '15px',
              height: '15px',
              left: `${segment.x * 15}px`,
              top: `${segment.y * 15}px`,
            }}
          />
        ))}

        <AnimatePresence>
          {gameState !== GameState.PLAYING && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-4 text-center"
            >
              <h2 className="text-2xl font-bold mb-4 text-[#ff00ff] glitch-hover">
                {gameState === GameState.IDLE ? 'LOAD_READY' : 'CONNECTION_LOST'}
              </h2>
              <button 
                onClick={resetGame}
                className="px-6 py-2 border-2 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-all duration-300 font-bold uppercase tracking-widest"
              >
                {gameState === GameState.IDLE ? 'BOOT_SEQUENCE' : 'RE_INITIATE'}
              </button>
              {gameState === GameState.GAME_OVER && (
                <p className="mt-4 text-[10px] text-white/50">SYSTEM FAILURE AT SCORE: {score}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-4 opacity-50">
        <div />
        <button onClick={() => direction.y === 0 && setDirection({x:0, y:-1})} className="p-2 border border-white/20 hover:border-[#00ffff]">▲</button>
        <div />
        <button onClick={() => direction.x === 0 && setDirection({x:-1, y:0})} className="p-2 border border-white/20 hover:border-[#00ffff]">◀</button>
        <button onClick={() => direction.y === 0 && setDirection({x:0, y:1})} className="p-2 border border-white/20 hover:border-[#00ffff]">▼</button>
        <button onClick={() => direction.x === 0 && setDirection({x:1, y:0})} className="p-2 border border-white/20 hover:border-[#00ffff]">▶</button>
      </div>
    </div>
  );
};
