'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  type Direction,
  type Difficulty,
  type GameMode,
  type GameState,
  type ItemType,
  type Position,
  DIFFICULTY_SPEEDS,
  GRID_SIZE,
  ITEM_EFFECTS,
  LEVELS,
  SKILL_INFO,
} from '@/lib/game-types'
import type { Skill, SkillType } from '@/lib/game-types'

const getInitialSkills = (): Skill[] => [
  { type: 'teleport', cooldown: 0, maxCooldown: SKILL_INFO.teleport.cooldown, active: false, duration: 0, maxDuration: SKILL_INFO.teleport.duration },
  { type: 'freeze', cooldown: 0, maxCooldown: SKILL_INFO.freeze.cooldown, active: false, duration: 0, maxDuration: SKILL_INFO.freeze.duration },
  { type: 'ghost', cooldown: 0, maxCooldown: SKILL_INFO.ghost.cooldown, active: false, duration: 0, maxDuration: SKILL_INFO.ghost.duration },
  { type: 'magnet', cooldown: 0, maxCooldown: SKILL_INFO.magnet.cooldown, active: false, duration: 0, maxDuration: SKILL_INFO.magnet.duration },
]

const getInitialState = (): GameState => ({
  snake: [{ x: 12, y: 12 }],
  direction: 'RIGHT',
  food: { x: 15, y: 12 },
  score: 0,
  highScore: 0,
  isPlaying: false,
  isPaused: false,
  gameOver: false,
  difficulty: 'medium',
  mode: 'endless',
  currentLevel: 1,
  activePowerUps: [],
  skills: getInitialSkills(),
  obstacles: [],
  powerUps: [],
  combo: 0,
  isShielded: false,
  isGhost: false,
})

function getRandomPosition(excludePositions: Position[] = [], obstacles: { position: Position }[] = []): Position {
  let pos: Position
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
  } while (
    excludePositions.some((p) => p.x === pos.x && p.y === pos.y) ||
    obstacles.some((o) => o.position.x === pos.x && o.position.y === pos.y)
  )
  return pos
}

export function useSnakeGame() {
  const [gameState, setGameState] = useState<GameState>(getInitialState)
  const directionQueueRef = useRef<Direction[]>([])
  const speedRef = useRef<number>(DIFFICULTY_SPEEDS.medium)

  const useSkill = useCallback((skillType: SkillType) => {
    setGameState((prev) => {
      const skillIndex = prev.skills.findIndex((s) => s.type === skillType)
      if (skillIndex === -1 || prev.skills[skillIndex].cooldown > 0) return prev

      const newSkills = [...prev.skills]
      const skill = { ...newSkills[skillIndex] }
      skill.cooldown = skill.maxCooldown
      skill.active = skill.maxDuration > 0
      skill.duration = skill.maxDuration
      newSkills[skillIndex] = skill

      let newState = { ...prev, skills: newSkills }

      switch (skillType) {
        case 'teleport':
          const newPos = getRandomPosition([...prev.snake, prev.food], prev.obstacles)
          newState.snake = [newPos, ...prev.snake.slice(1)]
          break
        case 'ghost':
          newState.isGhost = true
          break
      }

      return newState
    })
  }, [])

  const changeDirection = useCallback((newDirection: Direction) => {
    const opposites: Record<Direction, Direction> = {
      UP: 'DOWN',
      DOWN: 'UP',
      LEFT: 'RIGHT',
      RIGHT: 'LEFT',
    }

    setGameState((prev) => {
      if (!prev.isPlaying || prev.isPaused) return prev

      const lastDirection = directionQueueRef.current.length > 0 
        ? directionQueueRef.current[directionQueueRef.current.length - 1] 
        : prev.direction

      if (newDirection === opposites[lastDirection]) return prev
      if (directionQueueRef.current.length < 2) {
        directionQueueRef.current.push(newDirection)
      }

      return prev
    })
  }, [])

  const startGame = useCallback((mode: GameMode, difficulty: Difficulty) => {
    directionQueueRef.current = []
    const initialState = getInitialState()
    const obstacles = mode === 'levels' ? LEVELS[0].obstacles : []
    setGameState({
      ...initialState,
      mode,
      difficulty,
      isPlaying: true,
      obstacles,
      food: getRandomPosition([{ x: 12, y: 12 }], obstacles),
    })
  }, [])

  const togglePause = useCallback(() => {
    setGameState((prev) => ({ ...prev, isPaused: !prev.isPaused }))
  }, [])

  const resetGame = useCallback(() => {
    directionQueueRef.current = []
    setGameState(getInitialState())
  }, [])

  // Game loop
  useEffect(() => {
    if (!gameState.isPlaying || gameState.isPaused || gameState.gameOver) {
      return
    }

    // Calculate initial speed
    let speed = DIFFICULTY_SPEEDS[gameState.difficulty]
    if (gameState.mode === 'levels') {
      speed *= LEVELS[gameState.currentLevel - 1]?.speedMultiplier ?? 1
    }
    speedRef.current = speed

    const intervalId = window.setInterval(() => {
      setGameState((prev) => {
        if (!prev.isPlaying || prev.isPaused || prev.gameOver) return prev

        let direction = prev.direction
        if (directionQueueRef.current.length > 0) {
          direction = directionQueueRef.current.shift()!
        }

        const head = prev.snake[0]
        let newHead: Position

        switch (direction) {
          case 'UP':
            newHead = { x: head.x, y: head.y - 1 }
            break
          case 'DOWN':
            newHead = { x: head.x, y: head.y + 1 }
            break
          case 'LEFT':
            newHead = { x: head.x - 1, y: head.y }
            break
          case 'RIGHT':
            newHead = { x: head.x + 1, y: head.y }
            break
        }

        // Wrap around edges
        if (newHead.x < 0) newHead.x = GRID_SIZE - 1
        if (newHead.x >= GRID_SIZE) newHead.x = 0
        if (newHead.y < 0) newHead.y = GRID_SIZE - 1
        if (newHead.y >= GRID_SIZE) newHead.y = 0

        // Check collision with self
        const selfCollision = prev.snake.some((segment, i) => i !== 0 && segment.x === newHead.x && segment.y === newHead.y)
        
        // Check collision with obstacles
        const obstacleCollision = prev.obstacles.some(
          (obs) => obs.position.x === newHead.x && obs.position.y === newHead.y
        )

        if (selfCollision || (obstacleCollision && !prev.isGhost && !prev.isShielded)) {
          if (prev.isShielded) {
            return {
              ...prev,
              isShielded: false,
              activePowerUps: prev.activePowerUps.filter((p) => p.type !== 'shield'),
            }
          }
          return {
            ...prev,
            isPlaying: false,
            gameOver: true,
            highScore: Math.max(prev.score, prev.highScore),
          }
        }

        const newSnake = [newHead, ...prev.snake]
        let newScore = prev.score
        let newCombo = prev.combo
        let newPowerUps = prev.powerUps
        let newFood = prev.food

        // Check food collision
        const ateFood = newHead.x === prev.food.x && newHead.y === prev.food.y
        if (ateFood) {
          const hasDoublePoints = prev.activePowerUps.some((p) => p.type === 'double_points')
          const points = (10 + newCombo * 2) * (hasDoublePoints ? 2 : 1)
          newScore = prev.score + points
          newCombo = prev.combo + 1
          newFood = getRandomPosition([...newSnake], prev.obstacles)
          
          // Spawn power-up with 30% chance
          if (prev.powerUps.length < 2 && Math.random() < 0.3) {
            const types: ItemType[] = ['speed_boost', 'slow_motion', 'shield', 'double_points', 'shrink']
            const type = types[Math.floor(Math.random() * types.length)]
            const powerUpPos = getRandomPosition([...newSnake, newFood, ...prev.powerUps.map((p) => p.position)], prev.obstacles)
            newPowerUps = [...prev.powerUps, { position: powerUpPos, type, duration: 10000 }]
          }
        } else {
          newSnake.pop()
          newCombo = 0
        }

        // Check power-up collision
        const hitPowerUp = prev.powerUps.find(
          (p) => p.position.x === newHead.x && p.position.y === newHead.y
        )
        
        let newActivePowerUps = prev.activePowerUps
        let newShielded = prev.isShielded
        let finalSnake = newSnake
        
        if (hitPowerUp) {
          newPowerUps = newPowerUps.filter((p) => p !== hitPowerUp)
          const effect = ITEM_EFFECTS[hitPowerUp.type]
          
          if (hitPowerUp.type === 'shrink') {
            finalSnake = newSnake.length > 3 ? newSnake.slice(0, -2) : newSnake
          } else if (hitPowerUp.type === 'shield') {
            newShielded = true
            newActivePowerUps = [
              ...prev.activePowerUps.filter((p) => p.type !== 'shield'),
              { type: hitPowerUp.type, remainingTime: effect.duration },
            ]
          } else {
            newActivePowerUps = [
              ...prev.activePowerUps.filter((p) => p.type !== hitPowerUp.type),
              { type: hitPowerUp.type, remainingTime: effect.duration },
            ]
          }
        }

        // Check level completion
        if (prev.mode === 'levels') {
          const currentLevel = LEVELS[prev.currentLevel - 1]
          if (newScore >= currentLevel.targetScore && prev.currentLevel < LEVELS.length) {
            const nextLevelObstacles = LEVELS[prev.currentLevel].obstacles
            return {
              ...prev,
              snake: [{ x: 12, y: 12 }],
              direction: 'RIGHT' as Direction,
              food: getRandomPosition([{ x: 12, y: 12 }], nextLevelObstacles),
              score: newScore,
              combo: 0,
              currentLevel: prev.currentLevel + 1,
              obstacles: nextLevelObstacles,
              powerUps: [],
              activePowerUps: [],
            }
          }
        }

        return {
          ...prev,
          snake: finalSnake,
          direction,
          food: newFood,
          score: newScore,
          combo: newCombo,
          powerUps: newPowerUps,
          activePowerUps: newActivePowerUps,
          isShielded: newShielded,
        }
      })
    }, speed)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [gameState.isPlaying, gameState.isPaused, gameState.gameOver, gameState.difficulty, gameState.mode, gameState.currentLevel])

  // Update power-up timers
  useEffect(() => {
    if (!gameState.isPlaying || gameState.isPaused) return

    const interval = window.setInterval(() => {
      setGameState((prev) => {
        const newActivePowerUps = prev.activePowerUps
          .map((p) => ({ ...p, remainingTime: p.remainingTime - 100 }))
          .filter((p) => p.remainingTime > 0)

        const wasShielded = prev.activePowerUps.some((p) => p.type === 'shield')
        const isStillShielded = newActivePowerUps.some((p) => p.type === 'shield')

        const newSkills = prev.skills.map((skill) => {
          const newSkill = { ...skill }
          if (newSkill.cooldown > 0) newSkill.cooldown -= 100
          if (newSkill.active && newSkill.duration > 0) {
            newSkill.duration -= 100
            if (newSkill.duration <= 0) {
              newSkill.active = false
            }
          }
          return newSkill
        })

        const ghostSkill = newSkills.find((s) => s.type === 'ghost')
        const isGhost = ghostSkill?.active ?? false

        return {
          ...prev,
          activePowerUps: newActivePowerUps,
          skills: newSkills,
          isShielded: wasShielded ? isStillShielded : prev.isShielded,
          isGhost,
        }
      })
    }, 100)

    return () => window.clearInterval(interval)
  }, [gameState.isPlaying, gameState.isPaused])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault()
          changeDirection('UP')
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault()
          changeDirection('DOWN')
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault()
          changeDirection('LEFT')
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault()
          changeDirection('RIGHT')
          break
        case ' ':
          e.preventDefault()
          if (gameState.isPlaying) togglePause()
          break
        case '1':
          useSkill('teleport')
          break
        case '2':
          useSkill('freeze')
          break
        case '3':
          useSkill('ghost')
          break
        case '4':
          useSkill('magnet')
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [changeDirection, togglePause, useSkill, gameState.isPlaying])

  return {
    gameState,
    startGame,
    togglePause,
    resetGame,
    changeDirection,
    useSkill,
  }
}
