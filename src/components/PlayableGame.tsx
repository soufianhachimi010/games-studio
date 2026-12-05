/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Gamepad, Trophy, RotateCcw, Play, Award, Volume2, VolumeX, 
  ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Check, Star 
} from 'lucide-react';

interface PlayableGameProps {
  gameSlug: 'flappy-bird-clone' | 'tile-match-puzzle' | '2048-original' | 'snake-classic';
}

export const PlayableGame: React.FC<PlayableGameProps> = ({ gameSlug }) => {
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Simple Synthesizer for Retro Game Sound Effects using Web Audio API
  const playSound = (type: 'jump' | 'score' | 'match' | 'gameover' | 'win') => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'jump') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (type === 'score') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (type === 'match') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(392, ctx.currentTime); // G4
        osc.frequency.setValueAtTime(587.33, ctx.currentTime + 0.07); // D5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.14); // G5
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === 'gameover') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'win') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(261.63, ctx.currentTime); // C4
        osc.frequency.setValueAtTime(329.63, ctx.currentTime + 0.08); // E4
        osc.frequency.setValueAtTime(392.00, ctx.currentTime + 0.16); // G4
        osc.frequency.setValueAtTime(523.25, ctx.currentTime + 0.24); // C5
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      }
    } catch (e) {
      console.warn('Web Audio API not supported or blocked by user gesture', e);
    }
  };

  return (
    <div className="w-full bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-2xl relative">
      {/* Game Bar */}
      <div className="bg-gray-950 px-4 py-3 flex items-center justify-between border-b border-gray-850">
        <div className="flex items-center gap-2">
          <Gamepad className="w-5 h-5 text-purple-400" />
          <span className="font-display font-semibold text-gray-200 text-sm tracking-wide uppercase">
            {gameSlug.replace(/-/g, ' ')}
          </span>
        </div>
        <button 
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="text-gray-400 hover:text-white transition-colors p-1 rounded hover:bg-gray-850"
          title={soundEnabled ? 'Disable Game Audio' : 'Enable Game Audio'}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5 text-green-400" /> : <VolumeX className="w-5 h-5" />}
        </button>
      </div>

      {/* Embedded game screens */}
      <div className="p-4 md:p-6 bg-gray-900 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[420px]">
        {gameSlug === 'flappy-bird-clone' && <FlappyBirdGame playSound={playSound} />}
        {gameSlug === 'tile-match-puzzle' && <TileMatchGame playSound={playSound} />}
        {gameSlug === '2048-original' && <Game2048 playSound={playSound} />}
        {gameSlug === 'snake-classic' && <SnakeGame playSound={playSound} />}
      </div>
    </div>
  );
};

/* ============================================================================
   1. FLAPPY BIRD CLONE GAME
   ============================================================================ */
const FlappyBirdGame: React.FC<{ playSound: (t: 'jump' | 'score' | 'gameover') => void }> = ({ playSound }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem('flappy_high_score') || 0);
  });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  // Ref variables to maintain continuous physics state inside animation frame loop
  const physicsRef = useRef({
    birdY: 180,
    birdVelocity: 0,
    gravity: 0.35,
    lift: -6.5,
    pipes: [] as { x: number; top: number; bottom: number; passed: boolean }[],
    frame: 0,
    pipeSpeed: 2.2,
    pipeSpacing: 110,
    canvasHeight: 380,
    canvasWidth: 480
  });

  const jump = () => {
    if (isGameOver) {
      resetGame();
      return;
    }
    if (!isStarted) {
      setIsStarted(true);
    }
    physicsRef.current.birdVelocity = physicsRef.current.lift;
    playSound('jump');
  };

  const resetGame = () => {
    physicsRef.current.birdY = 180;
    physicsRef.current.birdVelocity = 0;
    physicsRef.current.pipes = [];
    physicsRef.current.frame = 0;
    setScore(0);
    setIsGameOver(false);
    setIsStarted(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver, isStarted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const renderLoop = () => {
      // Clear
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sky gradient background
      const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      skyGrad.addColorStop(0, '#1E1B4B'); // deep indigo
      skyGrad.addColorStop(1, '#312E81');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle retro background mountains/city
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);
      ctx.lineTo(80, canvas.height - 40);
      ctx.lineTo(160, canvas.height - 15);
      ctx.lineTo(240, canvas.height - 50);
      ctx.lineTo(320, canvas.height - 20);
      ctx.lineTo(400, canvas.height - 60);
      ctx.lineTo(canvas.width, canvas.height);
      ctx.fill();

      const physics = physicsRef.current;

      if (isStarted && !isGameOver) {
        physics.frame++;
        physics.birdVelocity += physics.gravity;
        physics.birdY += physics.birdVelocity;

        // Keep inside bounds
        if (physics.birdY > canvas.height - 15) {
          physics.birdY = canvas.height - 15;
          handleGameOver();
        }
        if (physics.birdY < 0) {
          physics.birdY = 0;
          physics.birdVelocity = 0;
        }

        // Spawn Pipes
        if (physics.frame % physics.pipeSpacing === 0) {
          const gap = 110;
          const minH = 40;
          const maxH = canvas.height - gap - minH;
          const top = Math.floor(Math.random() * (maxH - minH)) + minH;
          const bottom = canvas.height - top - gap;
          physics.pipes.push({
            x: canvas.width,
            top,
            bottom,
            passed: false
          });
        }

        // Move Pipes and check collisions
        for (let i = physics.pipes.length - 1; i >= 0; i--) {
          const p = physics.pipes[i];
          p.x -= physics.pipeSpeed;

          // Bird rectangle
          const birdX = 80;
          const birdRadius = 11;

          // Check pipe bounding boxes
          const pipeWidth = 52;
          if (
            birdX + birdRadius > p.x &&
            birdX - birdRadius < p.x + pipeWidth &&
            (physics.birdY - birdRadius < p.top || physics.birdY + birdRadius > canvas.height - p.bottom)
          ) {
            handleGameOver();
          }

          // Check if passed
          if (!p.passed && p.x + pipeWidth < birdX) {
            p.passed = true;
            setScore(prev => {
              const next = prev + 1;
              playSound('score');
              if (next > highScore) {
                setHighScore(next);
                localStorage.setItem('flappy_high_score', String(next));
              }
              return next;
            });
          }

          // Remove out of bounds pipes
          if (p.x < -pipeWidth) {
            physics.pipes.splice(i, 1);
          }
        }
      }

      // Draw Pipes
      physics.pipes.forEach(p => {
        // Gradient for pipes
        const pipeGrad = ctx.createLinearGradient(p.x, 0, p.x + 52, 0);
        pipeGrad.addColorStop(0, '#10B981'); // emerald green
        pipeGrad.addColorStop(0.5, '#34D399');
        pipeGrad.addColorStop(1, '#059669');

        ctx.fillStyle = pipeGrad;
        ctx.strokeStyle = '#047857';
        ctx.lineWidth = 2;

        // Top pipe
        ctx.fillRect(p.x, 0, 52, p.top);
        ctx.strokeRect(p.x, -5, 52, p.top + 5);
        // Top cap lip
        ctx.fillStyle = '#059669';
        ctx.fillRect(p.x - 3, p.top - 18, 58, 18);
        ctx.strokeRect(p.x - 3, p.top - 18, 58, 18);

        // Bottom pipe
        ctx.fillStyle = pipeGrad;
        ctx.fillRect(p.x, canvas.height - p.bottom, 52, p.bottom);
        ctx.strokeRect(p.x, canvas.height - p.bottom, 52, p.bottom + 5);
        // Bottom cap lip
        ctx.fillStyle = '#059669';
        ctx.fillRect(p.x - 3, canvas.height - p.bottom, 58, 18);
        ctx.strokeRect(p.x - 3, canvas.height - p.bottom, 58, 18);
      });

      // Draw Bird
      const birdX = 80;
      ctx.save();
      ctx.translate(birdX, physics.birdY);
      // Rotate based on velocity
      const angle = Math.min(Math.PI / 4, Math.max(-Math.PI / 7, physics.birdVelocity * 0.08));
      ctx.rotate(angle);

      // Yellow core body
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Wing
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.ellipse(-5, -1, 6, 4, Math.PI / 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Big Eye
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(4, -4, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(5, -4, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Orange Beak
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(8, -1);
      ctx.lineTo(15, 2);
      ctx.lineTo(8, 5);
      ctx.closePath();
      ctx.fill();

      ctx.restore();

      // Draw floor line
      ctx.fillStyle = '#1F2937';
      ctx.fillRect(0, canvas.height - 5, canvas.width, 5);

      // Display guide overlay before start
      if (!isStarted) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = '18px Poppins, sans-serif';
        ctx.fillStyle = '#FFF';
        ctx.textAlign = 'center';
        ctx.fillText('FLAPPY BIRD REBORN', canvas.width / 2, canvas.height / 2 - 30);

        ctx.font = '13px Inter, sans-serif';
        ctx.fillStyle = '#CBD5E1';
        ctx.fillText('Press SPACEBAR or CLICK to Flap & Fly', canvas.width / 2, canvas.height / 2 + 10);
        ctx.fillStyle = '#10B981';
        ctx.fillText('👉 Let\'s Beat Your High Score! 👈', canvas.width / 2, canvas.height / 2 + 40);
      }

      animId = requestAnimationFrame(renderLoop);
    };

    const handleGameOver = () => {
      setIsGameOver(true);
      playSound('gameover');
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isStarted, isGameOver]);

  return (
    <div className="flex flex-col items-center w-full max-w-md">
      {/* HUD Panel */}
      <div className="w-full flex justify-between px-3 py-2 bg-gray-950 rounded-xl mb-4 text-xs font-mono border border-gray-800">
        <div className="flex items-center gap-1 text-gray-400">
          Score: <span className="text-purple-400 font-bold text-sm">{score}</span>
        </div>
        <div className="flex items-center gap-1 text-gray-400">
          <Trophy className="w-3.5 h-3.5 text-yellow-400" />
          High Score: <span className="text-yellow-400 font-bold">{highScore}</span>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div 
        className="relative bg-gray-950 rounded-xl overflow-hidden cursor-pointer border-2 border-purple-500/20 hover:border-purple-500/40 transition-colors w-full"
        onClick={jump}
        style={{ aspectRatio: '4 / 3' }}
      >
        <canvas 
          ref={canvasRef} 
          width={480} 
          height={360} 
          className="w-full h-full block"
        />

        {/* Game Over Screen Overlay */}
        {isGameOver && (
          <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center animate-fade-in p-4 text-center">
            <Trophy className="w-12 h-12 text-yellow-500 mb-2" />
            <h3 className="font-display font-bold text-white text-xl uppercase tracking-wider mb-1">
              Game Over
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              You scored <span className="text-purple-400 font-bold">{score}</span> points!
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                resetGame();
              }}
              className="px-6 py-2 bg-gradient-brand text-white font-display font-medium rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Play Again
            </button>
          </div>
        )}
      </div>

      <div className="text-center text-xs text-gray-400 mt-3 flex items-center gap-1.5 justify-center">
        <kbd className="px-1.5 py-0.5 bg-gray-800 rounded border border-gray-750 font-sans shadow text-gray-300">Space</kbd> or <span className="text-purple-400 font-semibold">Click</span> to play
      </div>
    </div>
  );
};


/* ============================================================================
   2. TILE MATCH PUZZLE GAME
   ============================================================================ */
// Simple game icons array using simple string descriptions
const SHUFFLED_CARDS = [
  '🎮', '⚔️', '🏆', '💎', '🎯', '👑', '⭐️', '👾',
  '🎮', '⚔️', '🏆', '💎', '🎯', '👑', '⭐️', '👾'
];

const TileMatchGame: React.FC<{ playSound: (t: 'jump' | 'match' | 'win') => void }> = ({ playSound }) => {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [win, setWin] = useState(false);

  const initGame = () => {
    // Shuffle
    const shuffled = [...SHUFFLED_CARDS].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setScore(0);
    setWin(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (idx: number) => {
    if (flipped.includes(idx) || matched.includes(idx) || flipped.length >= 2 || win) {
      return;
    }

    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);
    playSound('jump');

    if (nextFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [firstIdx, secondIdx] = nextFlipped;
      
      if (cards[firstIdx] === cards[secondIdx]) {
        // Match!
        setTimeout(() => {
          setMatched(prev => {
            const next = [...prev, firstIdx, secondIdx];
            playSound('match');
            setScore(s => s + 100);
            if (next.length === cards.length) {
              setWin(true);
              playSound('win');
            }
            return next;
          });
          setFlipped([]);
        }, 350);
      } else {
        // No Match
        setTimeout(() => {
          setFlipped([]);
          setScore(s => Math.max(0, s - 10));
        }, 1000);
      }
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center">
      {/* HUD */}
      <div className="w-full flex justify-between px-3 py-2 bg-gray-950 rounded-xl mb-4 text-xs font-mono border border-gray-800">
        <div className="text-gray-400">Moves: <span className="text-purple-400 font-bold">{moves}</span></div>
        <div className="text-gray-400">Score: <span className="text-green-400 font-bold">{score}</span></div>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-4 gap-2.5 w-full bg-gray-950 p-4 rounded-2xl border border-gray-800 relative">
        {cards.map((emoji, idx) => {
          const isFlipped = flipped.includes(idx);
          const isMatched = matched.includes(idx);

          return (
            <button
              key={idx}
              onClick={() => handleCardClick(idx)}
              className={`aspect-square text-3xl flex items-center justify-center rounded-xl font-display font-bold transition-all duration-300 transform shadow-md ${
                isFlipped || isMatched
                  ? 'bg-purple-600 text-white rotate-0'
                  : 'bg-gray-800 hover:bg-gray-700 hover:scale-105 active:scale-95 text-transparent -rotate-12'
              }`}
            >
              {(isFlipped || isMatched) ? emoji : '❓'}
            </button>
          );
        })}

        {/* Win overlay */}
        {win && (
          <div className="absolute inset-0 bg-black/85 rounded-2xl flex flex-col items-center justify-center animate-fade-in p-4 text-center">
            <Trophy className="w-12 h-12 text-yellow-400 mb-2" />
            <h3 className="font-display font-bold text-white text-lg tracking-wide uppercase">
              Puzzle Solved!
            </h3>
            <p className="text-xs text-gray-400 mt-1 mb-4">
              Completed in <span className="text-green-400 font-bold">{moves}</span> moves with{' '}
              <span className="text-purple-400 font-bold">{score}</span> points!
            </p>
            <button
              onClick={initGame}
              className="px-5 py-2 bg-gradient-brand text-white text-xs font-display font-medium rounded-xl hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restart Game
            </button>
          </div>
        )}
      </div>

      <button
        onClick={initGame}
        className="mt-4 px-4 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-xs text-gray-200 transition-colors flex items-center gap-1.5 font-display"
      >
        <RotateCcw className="w-3.5 h-3.5" /> Reset Grid
      </button>
    </div>
  );
};


/* ============================================================================
   3. 2048 ORIGINAL GAME
   ============================================================================ */
type Board2048 = number[][];

const Game2048: React.FC<{ playSound: (t: 'jump' | 'match' | 'win' | 'gameover') => void }> = ({ playSound }) => {
  const [board, setBoard] = useState<Board2048>([
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
  ]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    return Number(localStorage.getItem('2048_best_score') || 0);
  });
  const [gameOver, setGameOver] = useState(false);
  const [isWon, setIsWon] = useState(false);

  // Spawns a random 2 or 4 in an empty cell
  const addRandomTile = (currentBoard: Board2048): Board2048 => {
    const copy = currentBoard.map(row => [...row]);
    const emptyCells: { r: number; c: number }[] = [];

    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (copy[r][c] === 0) {
          emptyCells.push({ r, c });
        }
      }
    }

    if (emptyCells.length > 0) {
      const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
      copy[r][c] = Math.random() < 0.9 ? 2 : 4;
    }
    return copy;
  };

  const initGame = () => {
    let fresh = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ];
    fresh = addRandomTile(fresh);
    fresh = addRandomTile(fresh);
    setBoard(fresh);
    setScore(0);
    setGameOver(false);
    setIsWon(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  // Slide & Merge Row (towards left)
  const slideAndMergeRow = (row: number[]): { newRow: number[]; scoreGained: number } => {
    // 1. Remove zeros
    const filtered = row.filter(val => val !== 0);
    const newRow: number[] = [];
    let scoreGained = 0;
    let i = 0;

    while (i < filtered.length) {
      if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
        const mergedVal = filtered[i] * 2;
        newRow.push(mergedVal);
        scoreGained += mergedVal;
        if (mergedVal === 2048) {
          setIsWon(true);
        }
        i += 2;
      } else {
        newRow.push(filtered[i]);
        i++;
      }
    }

    // Pad with zeros
    while (newRow.length < 4) {
      newRow.push(0);
    }

    return { newRow, scoreGained };
  };

  // Shift Board directions
  const moveBoard = (dir: 'LEFT' | 'RIGHT' | 'UP' | 'DOWN') => {
    if (gameOver) return;

    let nextBoard = board.map(row => [...row]);
    let totalScoreGained = 0;
    let changed = false;

    if (dir === 'LEFT') {
      for (let r = 0; r < 4; r++) {
        const { newRow, scoreGained } = slideAndMergeRow(nextBoard[r]);
        if (JSON.stringify(nextBoard[r]) !== JSON.stringify(newRow)) {
          changed = true;
        }
        nextBoard[r] = newRow;
        totalScoreGained += scoreGained;
      }
    } else if (dir === 'RIGHT') {
      for (let r = 0; r < 4; r++) {
        const reversed = [...nextBoard[r]].reverse();
        const { newRow, scoreGained } = slideAndMergeRow(reversed);
        const finalRow = [...newRow].reverse();
        if (JSON.stringify(nextBoard[r]) !== JSON.stringify(finalRow)) {
          changed = true;
        }
        nextBoard[r] = finalRow;
        totalScoreGained += scoreGained;
      }
    } else if (dir === 'UP') {
      // Transpose columns to rows, slide, transpose back
      for (let c = 0; c < 4; c++) {
        const col = [nextBoard[0][c], nextBoard[1][c], nextBoard[2][c], nextBoard[3][c]];
        const { newRow, scoreGained } = slideAndMergeRow(col);
        for (let r = 0; r < 4; r++) {
          if (nextBoard[r][c] !== newRow[r]) {
            changed = true;
          }
          nextBoard[r][c] = newRow[r];
        }
        totalScoreGained += scoreGained;
      }
    } else if (dir === 'DOWN') {
      for (let c = 0; c < 4; c++) {
        const col = [nextBoard[0][c], nextBoard[1][c], nextBoard[2][c], nextBoard[3][c]].reverse();
        const { newRow, scoreGained } = slideAndMergeRow(col);
        const finalCol = [...newRow].reverse();
        for (let r = 0; r < 4; r++) {
          if (nextBoard[r][c] !== finalCol[r]) {
            changed = true;
          }
          nextBoard[r][c] = finalCol[r];
        }
        totalScoreGained += scoreGained;
      }
    }

    if (changed) {
      const withRandom = addRandomTile(nextBoard);
      setBoard(withRandom);
      playSound('jump');
      
      if (totalScoreGained > 0) {
        playSound('match');
        setScore(prev => {
          const next = prev + totalScoreGained;
          if (next > bestScore) {
            setBestScore(next);
            localStorage.setItem('2048_best_score', String(next));
          }
          return next;
        });
      }

      // Check if game over (no moves left)
      if (checkGameOver(withRandom)) {
        setGameOver(true);
        playSound('gameover');
      }
    }
  };

  const checkGameOver = (b: Board2048): boolean => {
    // Look for empty cell
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (b[r][c] === 0) return false;
      }
    }
    // Look for horizontally adjacent identical cells
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        if (b[r][c] === b[r][c + 1]) return false;
      }
    }
    // Look for vertically adjacent identical cells
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 3; r++) {
        if (b[r][c] === b[r + 1][c]) return false;
      }
    }
    return true;
  };

  // Arrow Keys Support
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'ArrowUp') moveBoard('UP');
        if (e.key === 'ArrowDown') moveBoard('DOWN');
        if (e.key === 'ArrowLeft') moveBoard('LEFT');
        if (e.key === 'ArrowRight') moveBoard('RIGHT');
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [board, gameOver]);

  // Color Mapping for 2048 tiles
  const getTileColor = (val: number): string => {
    switch (val) {
      case 2: return 'bg-gray-800 text-gray-200 border-gray-700';
      case 4: return 'bg-gray-700 text-gray-100 border-gray-650';
      case 8: return 'bg-orange-500 text-white border-orange-400';
      case 16: return 'bg-orange-600 text-white border-orange-500 font-semibold';
      case 32: return 'bg-rose-500 text-white border-rose-400 font-semibold';
      case 64: return 'bg-rose-600 text-white border-rose-500 font-bold';
      case 128: return 'bg-amber-400 text-gray-950 border-amber-300 font-bold shadow-sm';
      case 256: return 'bg-amber-500 text-gray-950 border-amber-400 font-bold shadow-md';
      case 512: return 'bg-yellow-400 text-gray-950 border-yellow-300 font-bold shadow-lg';
      case 1024: return 'bg-purple-500 text-white border-purple-400 font-bold shadow-xl';
      case 2048: return 'bg-gradient-brand text-white border-purple-400 font-extrabold animate-pulse';
      default: return 'bg-gray-900 border-gray-850';
    }
  };

  return (
    <div className="w-full max-w-xs flex flex-col items-center">
      {/* HUD Panel */}
      <div className="w-full flex justify-between px-3 py-2 bg-gray-950 rounded-xl mb-4 text-xs font-mono border border-gray-800">
        <div className="text-gray-400">Score: <span className="text-purple-400 font-bold">{score}</span></div>
        <div className="text-gray-400 flex items-center gap-1">
          <Trophy className="w-3.5 h-3.5 text-yellow-500" /> Best: <span className="text-yellow-400 font-bold">{bestScore}</span>
        </div>
      </div>

      {/* 4x4 Grid Board */}
      <div className="grid grid-cols-4 gap-2 w-full aspect-square bg-gray-950 p-3 rounded-2xl border border-gray-800 relative">
        {board.map((row, r) => 
          row.map((val, c) => (
            <div
              key={`${r}-${c}`}
              className={`aspect-square flex items-center justify-center rounded-xl border text-xl font-display font-extrabold transition-all duration-100 ${getTileColor(val)}`}
            >
              {val !== 0 ? val : ''}
            </div>
          ))
        )}

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/85 rounded-2xl flex flex-col items-center justify-center animate-fade-in p-4 text-center">
            <Trophy className="w-12 h-12 text-gray-500 mb-2" />
            <h3 className="font-display font-bold text-white text-lg tracking-wide uppercase">
              No Moves Left
            </h3>
            <p className="text-xs text-gray-400 mt-1 mb-4">
              You finished with <span className="text-purple-400 font-bold">{score}</span> points!
            </p>
            <button
              onClick={initGame}
              className="px-5 py-2 bg-gradient-brand text-white text-xs font-display font-medium rounded-xl hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restart Game
            </button>
          </div>
        )}

        {/* Win Overlay */}
        {isWon && (
          <div className="absolute inset-0 bg-purple-950/90 rounded-2xl flex flex-col items-center justify-center animate-fade-in p-4 text-center">
            <Award className="w-14 h-14 text-yellow-400 mb-2 animate-bounce" />
            <h3 className="font-display font-bold text-white text-xl tracking-wide uppercase">
              You reached 2048!
            </h3>
            <p className="text-xs text-gray-300 mt-1 mb-4">
              Outstanding logical play! Keep merging to see your limit.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setIsWon(false)}
                className="px-4 py-1.5 bg-gray-800 text-white text-xs font-medium rounded-xl hover:bg-gray-700 transition-colors"
              >
                Keep Playing
              </button>
              <button
                onClick={initGame}
                className="px-4 py-1.5 bg-gradient-brand text-white text-xs font-medium rounded-xl hover:opacity-90 transition-opacity"
              >
                Reset Grid
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Responsive button controller */}
      <div className="flex flex-col items-center gap-1.5 mt-5 w-full">
        <button
          onClick={() => moveBoard('UP')}
          className="w-11 h-11 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 border border-gray-700 rounded-xl text-gray-200 flex items-center justify-center transition-all shadow"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <div className="flex justify-center gap-5 w-full">
          <button
            onClick={() => moveBoard('LEFT')}
            className="w-11 h-11 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 border border-gray-700 rounded-xl text-gray-200 flex items-center justify-center transition-all shadow"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={initGame}
            className="px-4 py-2 bg-gray-900 border border-gray-800 hover:bg-gray-800 text-xs font-display uppercase tracking-wider rounded-xl text-gray-300 flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> reset
          </button>
          <button
            onClick={() => moveBoard('RIGHT')}
            className="w-11 h-11 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 border border-gray-700 rounded-xl text-gray-200 flex items-center justify-center transition-all shadow"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <button
          onClick={() => moveBoard('DOWN')}
          className="w-11 h-11 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 border border-gray-700 rounded-xl text-gray-200 flex items-center justify-center transition-all shadow"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};


/* ============================================================================
   4. RETRO SNAKE GAME
   ============================================================================ */
type Point = { x: number; y: number };

const SnakeGame: React.FC<{ playSound: (t: 'jump' | 'score' | 'gameover') => void }> = ({ playSound }) => {
  const [snake, setSnake] = useState<Point[]>([
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 }
  ]);
  const [apple, setApple] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('UP');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem('snake_high_score') || 0);
  });
  const [gameOver, setGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  // Use reference values to bypass stale rendering states inside the timer interval
  const dirRef = useRef(direction);
  const snakeRef = useRef(snake);
  const appleRef = useRef(apple);

  useEffect(() => {
    dirRef.current = direction;
  }, [direction]);

  useEffect(() => {
    snakeRef.current = snake;
  }, [snake]);

  useEffect(() => {
    appleRef.current = apple;
  }, [apple]);

  const generateApple = (currentSnake: Point[]) => {
    let nextApple: Point;
    while (true) {
      nextApple = {
        x: Math.floor(Math.random() * 20),
        y: Math.floor(Math.random() * 20)
      };
      // Make sure apple doesn't spawn inside the snake's body
      const hitsBody = currentSnake.some(seg => seg.x === nextApple.x && seg.y === nextApple.y);
      if (!hitsBody) break;
    }
    setApple(nextApple);
    appleRef.current = nextApple;
  };

  const handleArrowInput = (newDir: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => {
    if (gameOver) {
      initGame();
      return;
    }
    if (!isStarted) {
      setIsStarted(true);
    }
    const current = dirRef.current;
    if (newDir === 'UP' && current !== 'DOWN') setDirection('UP');
    if (newDir === 'DOWN' && current !== 'UP') setDirection('DOWN');
    if (newDir === 'LEFT' && current !== 'RIGHT') setDirection('LEFT');
    if (newDir === 'RIGHT' && current !== 'LEFT') setDirection('RIGHT');
  };

  const initGame = () => {
    const startSnake = [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 }
    ];
    setSnake(startSnake);
    setDirection('UP');
    setScore(0);
    setGameOver(false);
    setIsStarted(false);
    generateApple(startSnake);
  };

  useEffect(() => {
    initGame();
  }, []);

  // Keyboard handler
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'ArrowUp') handleArrowInput('UP');
        if (e.key === 'ArrowDown') handleArrowInput('DOWN');
        if (e.key === 'ArrowLeft') handleArrowInput('LEFT');
        if (e.key === 'ArrowRight') handleArrowInput('RIGHT');
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [gameOver]);

  // Main game tick loop
  useEffect(() => {
    if (!isStarted || gameOver) return;

    const interval = setInterval(() => {
      const currentSnake = [...snakeRef.current];
      const head = { ...currentSnake[0] };
      const currentDir = dirRef.current;

      // Calculate head move
      if (currentDir === 'UP') head.y -= 1;
      if (currentDir === 'DOWN') head.y += 1;
      if (currentDir === 'LEFT') head.x -= 1;
      if (currentDir === 'RIGHT') head.x += 1;

      // Border bounds collision check
      if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
        handleGameOver();
        clearInterval(interval);
        return;
      }

      // Self-collision check
      const selfHit = currentSnake.some((seg, idx) => idx !== 0 && seg.x === head.x && seg.y === head.y);
      if (selfHit) {
        handleGameOver();
        clearInterval(interval);
        return;
      }

      // Append new head
      const nextSnake = [head, ...currentSnake];

      // Eat Apple check
      const currentApple = appleRef.current;
      if (head.x === currentApple.x && head.y === currentApple.y) {
        playSound('score');
        setScore(prev => {
          const next = prev + 10;
          if (next > highScore) {
            setHighScore(next);
            localStorage.setItem('snake_high_score', String(next));
          }
          return next;
        });
        generateApple(nextSnake);
      } else {
        // Pop tail
        nextSnake.pop();
      }

      setSnake(nextSnake);
    }, 120);

    const handleGameOver = () => {
      setGameOver(true);
      playSound('gameover');
    };

    return () => clearInterval(interval);
  }, [isStarted, gameOver]);

  return (
    <div className="w-full max-w-xs flex flex-col items-center">
      {/* HUD */}
      <div className="w-full flex justify-between px-3 py-2 bg-gray-950 rounded-xl mb-4 text-xs font-mono border border-gray-800">
        <div className="text-gray-400">Score: <span className="text-purple-400 font-bold">{score}</span></div>
        <div className="text-gray-400 flex items-center gap-1">
          <Trophy className="w-3.5 h-3.5 text-yellow-500" /> Best: <span className="text-yellow-400 font-bold">{highScore}</span>
        </div>
      </div>

      {/* Snake grid canvas */}
      <div className="w-full aspect-square bg-gray-950 rounded-2xl border-2 border-gray-800 p-1 flex items-center justify-center relative overflow-hidden">
        <div className="grid grid-cols-20 grid-rows-20 gap-0.5 w-full h-full">
          {Array.from({ length: 400 }).map((_, index) => {
            const x = index % 20;
            const y = Math.floor(index / 20);

            const isHead = snake[0]?.x === x && snake[0]?.y === y;
            const isBody = snake.slice(1).some(seg => seg.x === x && seg.y === y);
            const isApple = apple.x === x && apple.y === y;

            return (
              <div
                key={index}
                className={`w-full h-full rounded-[2px] transition-colors ${
                  isHead 
                    ? 'bg-purple-500 border border-purple-400' 
                    : isBody 
                    ? 'bg-purple-800' 
                    : isApple 
                    ? 'bg-emerald-400 scale-95 border border-emerald-300 animate-pulse' 
                    : 'bg-gray-900/45'
                }`}
              />
            );
          })}
        </div>

        {/* Start Game Message overlay */}
        {!isStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-4 text-center">
            <Trophy className="w-12 h-12 text-yellow-500 mb-2" />
            <h3 className="font-display font-bold text-white uppercase text-base">
              RETRO SNAKE ADVENTURE
            </h3>
            <p className="text-xs text-gray-400 mt-1 mb-4 leading-relaxed">
              Eat green pixel-apples and avoid grid borders!
            </p>
            <button
              onClick={() => setIsStarted(true)}
              className="px-5 py-2 bg-gradient-brand text-white text-xs font-display font-medium rounded-xl hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Start Game
            </button>
          </div>
        )}

        {/* Game Over Message overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center animate-fade-in p-4 text-center">
            <Trophy className="w-12 h-12 text-gray-500 mb-2" />
            <h3 className="font-display font-bold text-white text-lg tracking-wide uppercase">
              Snake Crashed!
            </h3>
            <p className="text-xs text-gray-400 mt-1 mb-4">
              Your score is <span className="text-purple-400 font-bold">{score}</span> points!
            </p>
            <button
              onClick={initGame}
              className="px-5 py-2 bg-gradient-brand text-white text-xs font-display font-medium rounded-xl hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restart Game
            </button>
          </div>
        )}
      </div>

      {/* Button controls */}
      <div className="flex flex-col items-center gap-1.5 mt-5 w-full">
        <button
          onClick={() => handleArrowInput('UP')}
          className="w-11 h-11 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 border border-gray-700 rounded-xl text-gray-200 flex items-center justify-center transition-all shadow"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <div className="flex justify-center gap-5 w-full">
          <button
            onClick={() => handleArrowInput('LEFT')}
            className="w-11 h-11 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 border border-gray-700 rounded-xl text-gray-200 flex items-center justify-center transition-all shadow"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={initGame}
            className="px-4 py-2 bg-gray-900 border border-gray-800 hover:bg-gray-800 text-xs font-display uppercase tracking-wider rounded-xl text-gray-300 flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            onClick={() => handleArrowInput('RIGHT')}
            className="w-11 h-11 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 border border-gray-700 rounded-xl text-gray-200 flex items-center justify-center transition-all shadow"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <button
          onClick={() => handleArrowInput('DOWN')}
          className="w-11 h-11 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 border border-gray-700 rounded-xl text-gray-200 flex items-center justify-center transition-all shadow"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
