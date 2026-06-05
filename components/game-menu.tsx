'use client'

import { Button } from '@/components/ui/button'
import { type Difficulty, type GameMode } from '@/lib/game-types'
import { Gamepad2, Infinity, Layers, Zap, Flame, Skull, Trophy } from 'lucide-react'

interface GameMenuProps {
  highScore: number
  onStartGame: (mode: GameMode, difficulty: Difficulty) => void
}

export function GameMenu({ highScore, onStartGame }: GameMenuProps) {
  const difficulties: { value: Difficulty; label: string; icon: React.ReactNode; color: string }[] = [
    { value: 'easy', label: '简单', icon: <Zap className="w-5 h-5" />, color: 'from-green-400 to-emerald-500' },
    { value: 'medium', label: '中等', icon: <Flame className="w-5 h-5" />, color: 'from-yellow-400 to-orange-500' },
    { value: 'hard', label: '困难', icon: <Skull className="w-5 h-5" />, color: 'from-red-400 to-rose-500' },
    { value: 'extreme', label: '极限', icon: <Skull className="w-5 h-5" />, color: 'from-purple-400 to-fuchsia-500' },
  ]

  return (
    <div className="flex flex-col items-center justify-center gap-8 p-8 min-h-[600px]">
      {/* Title */}
      <div className="text-center">
        <h1 
          className="text-6xl font-bold tracking-tighter mb-2"
          style={{
            background: 'linear-gradient(135deg, #50fa7b 0%, #00d4ff 50%, #ff6b9d 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 40px rgba(80, 250, 123, 0.5)',
          }}
        >
          霓虹贪吃蛇
        </h1>
        <p className="text-muted-foreground text-lg">选择模式开始游戏</p>
      </div>

      {/* High Score */}
      {highScore > 0 && (
        <div 
          className="flex items-center gap-3 px-6 py-3 rounded-full"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 250, 101, 0.2), rgba(255, 159, 67, 0.2))',
            border: '1px solid rgba(255, 250, 101, 0.3)',
            boxShadow: '0 0 20px rgba(255, 250, 101, 0.2)',
          }}
        >
          <Trophy className="w-6 h-6 text-yellow-400" />
          <span className="text-xl font-bold text-yellow-400">最高分: {highScore}</span>
        </div>
      )}

      {/* Game Modes */}
      <div className="grid grid-cols-2 gap-6 w-full max-w-md">
        <button
          onClick={() => {}}
          className="group relative p-6 rounded-2xl transition-all duration-300 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, rgba(80, 250, 123, 0.1), rgba(0, 212, 255, 0.1))',
            border: '2px solid rgba(80, 250, 123, 0.3)',
            boxShadow: '0 0 30px rgba(80, 250, 123, 0.2)',
          }}
        >
          <div className="flex flex-col items-center gap-3">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #50fa7b, #00d4ff)',
                boxShadow: '0 0 20px rgba(80, 250, 123, 0.5)',
              }}
            >
              <Layers className="w-8 h-8 text-black" />
            </div>
            <span className="text-xl font-bold text-primary">关卡模式</span>
            <span className="text-sm text-muted-foreground">5个精心设计的关卡</span>
          </div>
        </button>

        <button
          onClick={() => {}}
          className="group relative p-6 rounded-2xl transition-all duration-300 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.1), rgba(165, 94, 234, 0.1))',
            border: '2px solid rgba(255, 107, 157, 0.3)',
            boxShadow: '0 0 30px rgba(255, 107, 157, 0.2)',
          }}
        >
          <div className="flex flex-col items-center gap-3">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #ff6b9d, #a55eea)',
                boxShadow: '0 0 20px rgba(255, 107, 157, 0.5)',
              }}
            >
              <Infinity className="w-8 h-8 text-black" />
            </div>
            <span className="text-xl font-bold text-accent">无尽模式</span>
            <span className="text-sm text-muted-foreground">挑战你的极限</span>
          </div>
        </button>
      </div>

      {/* Difficulty Selection */}
      <div className="w-full max-w-lg">
        <h3 className="text-center text-lg font-semibold mb-4 text-muted-foreground">选择难度</h3>
        <div className="grid grid-cols-4 gap-3">
          {difficulties.map((diff) => (
            <div key={diff.value} className="flex flex-col gap-2">
              <button
                onClick={() => onStartGame('levels', diff.value)}
                className={`p-3 rounded-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br ${diff.color} text-black font-bold`}
                style={{
                  boxShadow: `0 0 20px rgba(255, 255, 255, 0.2)`,
                }}
              >
                <div className="flex flex-col items-center gap-1">
                  {diff.icon}
                  <span className="text-xs">{diff.label}</span>
                </div>
              </button>
              <span className="text-xs text-center text-muted-foreground">关卡</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-3 mt-2">
          {difficulties.map((diff) => (
            <div key={`endless-${diff.value}`} className="flex flex-col gap-2">
              <button
                onClick={() => onStartGame('endless', diff.value)}
                className={`p-3 rounded-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br ${diff.color} text-black font-bold opacity-80`}
                style={{
                  boxShadow: `0 0 20px rgba(255, 255, 255, 0.2)`,
                }}
              >
                <div className="flex flex-col items-center gap-1">
                  {diff.icon}
                  <span className="text-xs">{diff.label}</span>
                </div>
              </button>
              <span className="text-xs text-center text-muted-foreground">无尽</span>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div 
        className="p-4 rounded-xl w-full max-w-lg"
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <h3 className="text-center text-sm font-semibold mb-3 text-muted-foreground">操作说明</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-muted rounded text-xs">↑↓←→</kbd>
            <span className="text-muted-foreground">或 WASD 移动</span>
          </div>
          <div className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-muted rounded text-xs">空格</kbd>
            <span className="text-muted-foreground">暂停游戏</span>
          </div>
          <div className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-muted rounded text-xs">1-4</kbd>
            <span className="text-muted-foreground">释放技能</span>
          </div>
        </div>
      </div>
    </div>
  )
}
