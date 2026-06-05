'use client'

import { type GameState, type SkillType, SKILL_INFO, LEVELS, ITEM_EFFECTS } from '@/lib/game-types'
import { Pause, Play, RotateCcw, Zap, Snowflake, Ghost, Magnet, Trophy, Target, Timer, Shield, Sparkles } from 'lucide-react'

interface GameUIProps {
  gameState: GameState
  onPause: () => void
  onReset: () => void
  onUseSkill: (skill: SkillType) => void
}

export function GameUI({ gameState, onPause, onReset, onUseSkill }: GameUIProps) {
  const currentLevel = LEVELS[gameState.currentLevel - 1]

  const skillIcons: Record<SkillType, React.ReactNode> = {
    teleport: <Zap className="w-5 h-5" />,
    freeze: <Snowflake className="w-5 h-5" />,
    ghost: <Ghost className="w-5 h-5" />,
    magnet: <Magnet className="w-5 h-5" />,
  }

  const skillColors: Record<SkillType, string> = {
    teleport: '#fffa65',
    freeze: '#00d4ff',
    ghost: '#a55eea',
    magnet: '#ff6b9d',
  }

  return (
    <div className="flex flex-col gap-4 w-72">
      {/* Score Panel */}
      <div 
        className="p-4 rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, rgba(80, 250, 123, 0.15), rgba(0, 212, 255, 0.15))',
          border: '1px solid rgba(80, 250, 123, 0.3)',
          boxShadow: '0 0 30px rgba(80, 250, 123, 0.2)',
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">当前分数</span>
          </div>
          <span 
            className="text-3xl font-bold"
            style={{
              color: '#50fa7b',
              textShadow: '0 0 10px rgba(80, 250, 123, 0.5)',
            }}
          >
            {gameState.score}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-sm text-muted-foreground">最高分</span>
          </div>
          <span className="text-xl font-bold text-yellow-400">{gameState.highScore}</span>
        </div>
      </div>

      {/* Level Info (for level mode) */}
      {gameState.mode === 'levels' && currentLevel && (
        <div 
          className="p-4 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15), rgba(165, 94, 234, 0.15))',
            border: '1px solid rgba(255, 107, 157, 0.3)',
            boxShadow: '0 0 30px rgba(255, 107, 157, 0.2)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">关卡 {gameState.currentLevel}</span>
            <span 
              className="text-lg font-bold"
              style={{ color: '#ff6b9d' }}
            >
              {currentLevel.name}
            </span>
          </div>
          
          <div className="w-full bg-muted rounded-full h-2 mb-2">
            <div 
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: `${Math.min((gameState.score / currentLevel.targetScore) * 100, 100)}%`,
                background: 'linear-gradient(90deg, #ff6b9d, #a55eea)',
                boxShadow: '0 0 10px rgba(255, 107, 157, 0.5)',
              }}
            />
          </div>
          
          <div className="text-xs text-muted-foreground text-right">
            目标: {currentLevel.targetScore} 分
          </div>
        </div>
      )}

      {/* Active Power-ups */}
      {gameState.activePowerUps.length > 0 && (
        <div 
          className="p-4 rounded-2xl"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <span className="text-sm font-semibold">激活的道具</span>
          </div>
          <div className="flex flex-col gap-2">
            {gameState.activePowerUps.map((powerUp) => {
              const effect = ITEM_EFFECTS[powerUp.type]
              const progress = (powerUp.remainingTime / effect.duration) * 100
              
              const colors: Record<string, string> = {
                'neon-yellow': '#fffa65',
                'neon-cyan': '#00d4ff',
                'neon-pink': '#ff6b9d',
                'neon-orange': '#ff9f43',
                'neon-purple': '#a55eea',
              }
              const color = colors[effect.color] || '#fff'
              
              return (
                <div key={powerUp.type} className="flex items-center gap-2">
                  <span className="text-xs" style={{ color }}>{effect.name}</span>
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-100"
                      style={{ 
                        width: `${progress}%`,
                        background: color,
                        boxShadow: `0 0 5px ${color}`,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Skills */}
      <div 
        className="p-4 rounded-2xl"
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold">技能 (1-4)</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {gameState.skills.map((skill, index) => {
            const info = SKILL_INFO[skill.type]
            const isReady = skill.cooldown <= 0
            const progress = isReady ? 100 : ((skill.maxCooldown - skill.cooldown) / skill.maxCooldown) * 100
            
            return (
              <button
                key={skill.type}
                onClick={() => isReady && onUseSkill(skill.type)}
                disabled={!isReady || !gameState.isPlaying || gameState.isPaused}
                className="relative p-2 rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                style={{
                  background: isReady 
                    ? `linear-gradient(135deg, ${skillColors[skill.type]}22, ${skillColors[skill.type]}11)`
                    : 'rgba(255, 255, 255, 0.05)',
                  border: `1px solid ${isReady ? skillColors[skill.type] : 'rgba(255, 255, 255, 0.1)'}`,
                  boxShadow: isReady ? `0 0 15px ${skillColors[skill.type]}44` : 'none',
                }}
              >
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs text-muted-foreground">{index + 1}</span>
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ 
                      background: isReady ? skillColors[skill.type] : 'rgba(255, 255, 255, 0.1)',
                      color: isReady ? '#000' : '#666',
                    }}
                  >
                    {skillIcons[skill.type]}
                  </div>
                  <span className="text-xs font-medium" style={{ color: isReady ? skillColors[skill.type] : '#666' }}>
                    {info.name}
                  </span>
                </div>
                
                {!isReady && (
                  <div 
                    className="absolute inset-0 rounded-xl overflow-hidden"
                    style={{ background: 'rgba(0, 0, 0, 0.5)' }}
                  >
                    <div 
                      className="absolute bottom-0 left-0 right-0 h-1"
                      style={{
                        background: skillColors[skill.type],
                        width: `${progress}%`,
                        boxShadow: `0 0 5px ${skillColors[skill.type]}`,
                      }}
                    />
                  </div>
                )}
                
                {skill.active && (
                  <div 
                    className="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-pulse"
                    style={{ background: skillColors[skill.type], boxShadow: `0 0 10px ${skillColors[skill.type]}` }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-2">
        <button
          onClick={onPause}
          className="flex-1 p-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105"
          style={{
            background: gameState.isPaused 
              ? 'linear-gradient(135deg, #50fa7b, #00d4ff)'
              : 'linear-gradient(135deg, #ff9f43, #ff6b9d)',
            boxShadow: '0 0 20px rgba(255, 159, 67, 0.3)',
          }}
        >
          {gameState.isPaused ? (
            <>
              <Play className="w-5 h-5 text-black" />
              <span className="font-bold text-black">继续</span>
            </>
          ) : (
            <>
              <Pause className="w-5 h-5 text-black" />
              <span className="font-bold text-black">暂停</span>
            </>
          )}
        </button>
        
        <button
          onClick={onReset}
          className="p-3 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-105"
          style={{
            background: 'rgba(255, 71, 87, 0.2)',
            border: '1px solid rgba(255, 71, 87, 0.5)',
          }}
        >
          <RotateCcw className="w-5 h-5 text-red-400" />
        </button>
      </div>

      {/* Status indicators */}
      <div className="flex gap-2 flex-wrap">
        {gameState.isShielded && (
          <div 
            className="px-3 py-1.5 rounded-full flex items-center gap-2 animate-pulse"
            style={{
              background: 'rgba(255, 107, 157, 0.2)',
              border: '1px solid #ff6b9d',
            }}
          >
            <Shield className="w-4 h-4 text-pink-400" />
            <span className="text-xs text-pink-400 font-medium">护盾激活</span>
          </div>
        )}
        
        {gameState.isGhost && (
          <div 
            className="px-3 py-1.5 rounded-full flex items-center gap-2 animate-pulse"
            style={{
              background: 'rgba(165, 94, 234, 0.2)',
              border: '1px solid #a55eea',
            }}
          >
            <Ghost className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-purple-400 font-medium">幽灵模式</span>
          </div>
        )}
      </div>

      {/* Snake length */}
      <div className="text-center text-sm text-muted-foreground">
        蛇身长度: <span className="text-primary font-bold">{gameState.snake.length}</span>
      </div>
    </div>
  )
}
