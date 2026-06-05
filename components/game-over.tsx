'use client'

import { type GameState, LEVELS } from '@/lib/game-types'
import { Trophy, RotateCcw, Home, Star, Skull, Target, Clock } from 'lucide-react'

interface GameOverProps {
  gameState: GameState
  onRestart: () => void
  onMenu: () => void
}

export function GameOver({ gameState, onRestart, onMenu }: GameOverProps) {
  const isNewHighScore = gameState.score >= gameState.highScore && gameState.score > 0
  const currentLevel = LEVELS[gameState.currentLevel - 1]
  const completedAllLevels = gameState.mode === 'levels' && gameState.currentLevel > LEVELS.length

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center z-10"
      style={{
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div 
        className="p-8 rounded-3xl text-center max-w-md w-full mx-4"
        style={{
          background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.95), rgba(20, 20, 35, 0.95))',
          border: isNewHighScore 
            ? '2px solid rgba(255, 250, 101, 0.5)'
            : '2px solid rgba(255, 107, 157, 0.5)',
          boxShadow: isNewHighScore 
            ? '0 0 60px rgba(255, 250, 101, 0.3)'
            : '0 0 60px rgba(255, 107, 157, 0.3)',
        }}
      >
        {/* Icon */}
        <div 
          className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
          style={{
            background: isNewHighScore 
              ? 'linear-gradient(135deg, #fffa65, #ff9f43)'
              : completedAllLevels
              ? 'linear-gradient(135deg, #50fa7b, #00d4ff)'
              : 'linear-gradient(135deg, #ff6b9d, #a55eea)',
            boxShadow: isNewHighScore 
              ? '0 0 40px rgba(255, 250, 101, 0.5)'
              : '0 0 40px rgba(255, 107, 157, 0.5)',
          }}
        >
          {isNewHighScore ? (
            <Trophy className="w-10 h-10 text-black" />
          ) : completedAllLevels ? (
            <Star className="w-10 h-10 text-black" />
          ) : (
            <Skull className="w-10 h-10 text-black" />
          )}
        </div>

        {/* Title */}
        <h2 
          className="text-4xl font-bold mb-2"
          style={{
            background: isNewHighScore 
              ? 'linear-gradient(135deg, #fffa65, #ff9f43)'
              : completedAllLevels
              ? 'linear-gradient(135deg, #50fa7b, #00d4ff)'
              : 'linear-gradient(135deg, #ff6b9d, #a55eea)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {isNewHighScore 
            ? '新纪录！' 
            : completedAllLevels 
            ? '恭喜通关！' 
            : '游戏结束'}
        </h2>

        {/* Subtitle */}
        <p className="text-muted-foreground mb-6">
          {isNewHighScore 
            ? '太厉害了，你刷新了最高分！' 
            : completedAllLevels
            ? '你已经完成了所有关卡！'
            : '再接再厉，下次会更好！'}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div 
            className="p-4 rounded-xl"
            style={{
              background: 'rgba(80, 250, 123, 0.1)',
              border: '1px solid rgba(80, 250, 123, 0.3)',
            }}
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <Target className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">得分</span>
            </div>
            <span 
              className="text-3xl font-bold"
              style={{ color: '#50fa7b', textShadow: '0 0 10px rgba(80, 250, 123, 0.5)' }}
            >
              {gameState.score}
            </span>
          </div>
          
          <div 
            className="p-4 rounded-xl"
            style={{
              background: 'rgba(255, 250, 101, 0.1)',
              border: '1px solid rgba(255, 250, 101, 0.3)',
            }}
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <Trophy className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-muted-foreground">最高分</span>
            </div>
            <span 
              className="text-3xl font-bold"
              style={{ color: '#fffa65', textShadow: '0 0 10px rgba(255, 250, 101, 0.5)' }}
            >
              {Math.max(gameState.score, gameState.highScore)}
            </span>
          </div>
        </div>

        {/* Level info for level mode */}
        {gameState.mode === 'levels' && currentLevel && !completedAllLevels && (
          <div 
            className="p-3 rounded-xl mb-6"
            style={{
              background: 'rgba(255, 107, 157, 0.1)',
              border: '1px solid rgba(255, 107, 157, 0.3)',
            }}
          >
            <span className="text-sm text-muted-foreground">
              停在关卡 {gameState.currentLevel}: <span className="text-accent">{currentLevel.name}</span>
            </span>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="flex-1 p-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #50fa7b, #00d4ff)',
              boxShadow: '0 0 20px rgba(80, 250, 123, 0.3)',
            }}
          >
            <RotateCcw className="w-5 h-5 text-black" />
            <span className="font-bold text-black">再来一局</span>
          </button>
          
          <button
            onClick={onMenu}
            className="p-4 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <Home className="w-5 h-5" />
          </button>
        </div>

        {/* Tips */}
        <div className="mt-6 p-3 rounded-xl" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
          <p className="text-xs text-muted-foreground">
            💡 提示: 使用技能可以在危急时刻救你一命！按 1-4 键释放技能。
          </p>
        </div>
      </div>
    </div>
  )
}
