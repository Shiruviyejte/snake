'use client'

import { useEffect, useRef } from 'react'
import { type GameState, CELL_SIZE, GRID_SIZE, ITEM_EFFECTS } from '@/lib/game-types'

interface GameBoardProps {
  gameState: GameState
}

export function GameBoard({ gameState }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)
  const particlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const render = () => {
      // Clear canvas
      ctx.fillStyle = 'rgba(10, 10, 20, 0.95)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw grid with glow effect
      ctx.strokeStyle = 'rgba(50, 255, 150, 0.08)'
      ctx.lineWidth = 1
      for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath()
        ctx.moveTo(i * CELL_SIZE, 0)
        ctx.lineTo(i * CELL_SIZE, GRID_SIZE * CELL_SIZE)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(0, i * CELL_SIZE)
        ctx.lineTo(GRID_SIZE * CELL_SIZE, i * CELL_SIZE)
        ctx.stroke()
      }

      // Draw obstacles
      gameState.obstacles.forEach((obstacle) => {
        const x = obstacle.position.x * CELL_SIZE
        const y = obstacle.position.y * CELL_SIZE
        
        if (obstacle.type === 'wall') {
          // Wall with metallic look
          const gradient = ctx.createLinearGradient(x, y, x + CELL_SIZE, y + CELL_SIZE)
          gradient.addColorStop(0, '#4a5568')
          gradient.addColorStop(0.5, '#718096')
          gradient.addColorStop(1, '#4a5568')
          ctx.fillStyle = gradient
          ctx.fillRect(x + 2, y + 2, CELL_SIZE - 4, CELL_SIZE - 4)
          
          // Border glow
          ctx.shadowColor = '#718096'
          ctx.shadowBlur = 8
          ctx.strokeStyle = '#a0aec0'
          ctx.lineWidth = 2
          ctx.strokeRect(x + 2, y + 2, CELL_SIZE - 4, CELL_SIZE - 4)
          ctx.shadowBlur = 0
        } else if (obstacle.type === 'spike') {
          // Spike with danger glow
          ctx.shadowColor = '#ff4757'
          ctx.shadowBlur = 15
          ctx.fillStyle = '#ff4757'
          ctx.beginPath()
          ctx.moveTo(x + CELL_SIZE / 2, y + 3)
          ctx.lineTo(x + CELL_SIZE - 3, y + CELL_SIZE - 3)
          ctx.lineTo(x + 3, y + CELL_SIZE - 3)
          ctx.closePath()
          ctx.fill()
          ctx.shadowBlur = 0
        }
      })

      // Draw power-ups
      gameState.powerUps.forEach((powerUp) => {
        const x = powerUp.position.x * CELL_SIZE + CELL_SIZE / 2
        const y = powerUp.position.y * CELL_SIZE + CELL_SIZE / 2
        const effect = ITEM_EFFECTS[powerUp.type]
        
        const colors: Record<string, string> = {
          'neon-yellow': '#fffa65',
          'neon-cyan': '#00d4ff',
          'neon-pink': '#ff6b9d',
          'neon-orange': '#ff9f43',
          'neon-purple': '#a55eea',
        }
        const color = colors[effect.color] || '#fff'
        
        // Pulsing glow
        const pulse = Math.sin(Date.now() / 200) * 0.3 + 0.7
        ctx.shadowColor = color
        ctx.shadowBlur = 20 * pulse
        
        // Draw hexagon
        ctx.fillStyle = color
        ctx.beginPath()
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i - Math.PI / 6
          const px = x + Math.cos(angle) * (CELL_SIZE / 2 - 4) * pulse
          const py = y + Math.sin(angle) * (CELL_SIZE / 2 - 4) * pulse
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.closePath()
        ctx.fill()
        ctx.shadowBlur = 0
      })

      // Draw food with glow effect
      const foodX = gameState.food.x * CELL_SIZE + CELL_SIZE / 2
      const foodY = gameState.food.y * CELL_SIZE + CELL_SIZE / 2
      const foodPulse = Math.sin(Date.now() / 150) * 0.2 + 0.8
      
      // Food glow
      ctx.shadowColor = '#ff6b9d'
      ctx.shadowBlur = 25 * foodPulse
      
      // Food body
      const gradient = ctx.createRadialGradient(foodX, foodY, 0, foodX, foodY, CELL_SIZE / 2)
      gradient.addColorStop(0, '#ff9ff3')
      gradient.addColorStop(0.5, '#ff6b9d')
      gradient.addColorStop(1, '#ee5a88')
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(foodX, foodY, (CELL_SIZE / 2 - 3) * foodPulse, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0

      // Draw snake
      gameState.snake.forEach((segment, index) => {
        const x = segment.x * CELL_SIZE
        const y = segment.y * CELL_SIZE
        const isHead = index === 0
        
        // Calculate segment color based on position
        const hue = 145 + (index * 2) % 60
        const lightness = 60 - (index * 0.5) % 20
        
        let baseColor = `hsl(${hue}, 100%, ${lightness}%)`
        let glowColor = '#50fa7b'
        
        if (gameState.isShielded) {
          baseColor = `hsl(${310 + (index * 2) % 30}, 100%, ${lightness}%)`
          glowColor = '#ff6b9d'
        }
        
        if (gameState.isGhost) {
          ctx.globalAlpha = 0.5
          baseColor = `hsl(${200 + (index * 2) % 40}, 80%, ${lightness}%)`
          glowColor = '#00d4ff'
        }
        
        // Glow effect for snake
        ctx.shadowColor = glowColor
        ctx.shadowBlur = isHead ? 20 : 12
        
        if (isHead) {
          // Head with gradient
          const headGradient = ctx.createRadialGradient(
            x + CELL_SIZE / 2, y + CELL_SIZE / 2, 0,
            x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE
          )
          headGradient.addColorStop(0, '#8aff8a')
          headGradient.addColorStop(0.5, baseColor)
          headGradient.addColorStop(1, '#228B22')
          ctx.fillStyle = headGradient
          
          ctx.beginPath()
          ctx.roundRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2, 6)
          ctx.fill()
          
          // Eyes
          ctx.shadowBlur = 0
          ctx.fillStyle = '#fff'
          const eyeOffset = 4
          const eyeSize = 4
          
          let eye1X = x + CELL_SIZE / 2 - eyeOffset
          let eye2X = x + CELL_SIZE / 2 + eyeOffset
          let eye1Y = y + CELL_SIZE / 3
          let eye2Y = y + CELL_SIZE / 3
          
          if (gameState.direction === 'LEFT' || gameState.direction === 'RIGHT') {
            eye1Y = y + CELL_SIZE / 2 - eyeOffset
            eye2Y = y + CELL_SIZE / 2 + eyeOffset
            eye1X = gameState.direction === 'LEFT' ? x + CELL_SIZE / 3 : x + 2 * CELL_SIZE / 3
            eye2X = eye1X
          } else {
            eye1Y = gameState.direction === 'UP' ? y + CELL_SIZE / 3 : y + 2 * CELL_SIZE / 3
            eye2Y = eye1Y
          }
          
          ctx.beginPath()
          ctx.arc(eye1X, eye1Y, eyeSize, 0, Math.PI * 2)
          ctx.arc(eye2X, eye2Y, eyeSize, 0, Math.PI * 2)
          ctx.fill()
          
          // Pupils
          ctx.fillStyle = '#000'
          ctx.beginPath()
          ctx.arc(eye1X, eye1Y, 2, 0, Math.PI * 2)
          ctx.arc(eye2X, eye2Y, 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          // Body segments
          ctx.fillStyle = baseColor
          const size = CELL_SIZE - 4 - (index * 0.1)
          const offset = (CELL_SIZE - size) / 2
          ctx.beginPath()
          ctx.roundRect(x + offset, y + offset, size, size, 4)
          ctx.fill()
        }
        
        ctx.globalAlpha = 1
        ctx.shadowBlur = 0
      })

      // Draw particles
      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.02
        
        if (p.life <= 0) return false
        
        ctx.globalAlpha = p.life
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(p.x, p.y, 3 * p.life, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.globalAlpha = 1
        
        return true
      })

      // Draw border glow
      ctx.shadowColor = gameState.isPlaying && !gameState.isPaused ? '#50fa7b' : '#ff6b9d'
      ctx.shadowBlur = 15
      ctx.strokeStyle = gameState.isPlaying && !gameState.isPaused ? 'rgba(80, 250, 123, 0.5)' : 'rgba(255, 107, 157, 0.5)'
      ctx.lineWidth = 3
      ctx.strokeRect(0, 0, canvas.width, canvas.height)
      ctx.shadowBlur = 0

      animationRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationRef.current)
    }
  }, [gameState])

  // Add particles when eating food
  useEffect(() => {
    if (gameState.combo > 0 && gameState.snake.length > 0) {
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 / 8) * i
        particlesRef.current.push({
          x: gameState.snake[0].x * CELL_SIZE + CELL_SIZE / 2,
          y: gameState.snake[0].y * CELL_SIZE + CELL_SIZE / 2,
          vx: Math.cos(angle) * 3,
          vy: Math.sin(angle) * 3,
          life: 1,
          color: '#50fa7b',
        })
      }
    }
  }, [gameState.score, gameState.combo, gameState.snake])

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={GRID_SIZE * CELL_SIZE}
        height={GRID_SIZE * CELL_SIZE}
        className="rounded-lg border-2 border-primary/30"
        style={{
          boxShadow: `
            0 0 30px rgba(80, 250, 123, 0.3),
            inset 0 0 60px rgba(80, 250, 123, 0.1)
          `,
        }}
      />
      
      {/* Overlay effects */}
      {gameState.isShielded && (
        <div 
          className="absolute inset-0 rounded-lg pointer-events-none animate-pulse"
          style={{
            boxShadow: '0 0 40px rgba(255, 107, 157, 0.5), inset 0 0 40px rgba(255, 107, 157, 0.2)',
          }}
        />
      )}
      
      {gameState.isGhost && (
        <div 
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            background: 'radial-gradient(circle, transparent 30%, rgba(0, 212, 255, 0.2) 100%)',
          }}
        />
      )}

      {/* Combo indicator */}
      {gameState.combo > 1 && (
        <div 
          className="absolute top-4 left-1/2 -translate-x-1/2 text-2xl font-bold animate-bounce"
          style={{
            color: '#fffa65',
            textShadow: '0 0 20px #fffa65, 0 0 40px #fffa65',
          }}
        >
          {gameState.combo}x 连击!
        </div>
      )}
    </div>
  )
}
