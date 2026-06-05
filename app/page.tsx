'use client'

import { useSnakeGame } from '@/hooks/use-snake-game'
import { GameBoard } from '@/components/game-board'
import { GameMenu } from '@/components/game-menu'
import { GameUI } from '@/components/game-ui'
import { GameOver } from '@/components/game-over'
import { MobileControls } from '@/components/mobile-controls'

export default function SnakeGame() {
  const { gameState, startGame, togglePause, resetGame, changeDirection, useSkill } = useSnakeGame()

  return (
    <main 
      className="min-h-screen bg-background flex items-center justify-center p-4 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 20% 20%, rgba(80, 250, 123, 0.15) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 80%, rgba(255, 107, 157, 0.15) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
          linear-gradient(135deg, #0a0a14 0%, #0d0d1a 50%, #0a0a14 100%)
        `,
      }}
    >
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: ['#50fa7b', '#ff6b9d', '#00d4ff', '#fffa65'][i % 4],
              boxShadow: `0 0 10px ${['#50fa7b', '#ff6b9d', '#00d4ff', '#fffa65'][i % 4]}`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {!gameState.isPlaying && !gameState.gameOver ? (
        <GameMenu highScore={gameState.highScore} onStartGame={startGame} />
      ) : (
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 relative">
          <div className="relative">
            <GameBoard gameState={gameState} />
            
            {/* Pause overlay */}
            {gameState.isPaused && !gameState.gameOver && (
              <div 
                className="absolute inset-0 flex items-center justify-center rounded-lg"
                style={{
                  background: 'rgba(0, 0, 0, 0.7)',
                  backdropFilter: 'blur(5px)',
                }}
              >
                <div className="text-center">
                  <h2 
                    className="text-4xl font-bold mb-4"
                    style={{
                      background: 'linear-gradient(135deg, #fffa65, #ff9f43)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      textShadow: '0 0 30px rgba(255, 250, 101, 0.5)',
                    }}
                  >
                    暂停
                  </h2>
                  <p className="text-muted-foreground">按空格键继续</p>
                </div>
              </div>
            )}

            {/* Game over overlay */}
            {gameState.gameOver && (
              <GameOver 
                gameState={gameState}
                onRestart={() => startGame(gameState.mode, gameState.difficulty)}
                onMenu={resetGame}
              />
            )}

            {/* Mobile controls */}
            <MobileControls 
              onDirectionChange={changeDirection}
              disabled={!gameState.isPlaying || gameState.isPaused || gameState.gameOver}
            />
          </div>

          <GameUI 
            gameState={gameState}
            onPause={togglePause}
            onReset={resetGame}
            onUseSkill={useSkill}
          />
        </div>
      )}

      {/* Footer */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 text-center text-xs text-muted-foreground">
        <span className="opacity-50">使用 ↑↓←→ 或 WASD 控制方向 | 空格暂停 | 1-4 释放技能</span>
      </div>
    </main>
  )
}
