export type Position = {
  x: number
  y: number
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

export type Difficulty = 'easy' | 'medium' | 'hard' | 'extreme'

export type GameMode = 'levels' | 'endless'

export type ItemType = 'speed_boost' | 'slow_motion' | 'shield' | 'double_points' | 'shrink'

export type SkillType = 'teleport' | 'freeze' | 'ghost' | 'magnet'

export interface PowerUp {
  position: Position
  type: ItemType
  duration: number
}

export interface Skill {
  type: SkillType
  cooldown: number
  maxCooldown: number
  active: boolean
  duration: number
  maxDuration: number
}

export interface Obstacle {
  position: Position
  type: 'wall' | 'spike' | 'moving'
  direction?: Direction
}

export interface Level {
  id: number
  name: string
  targetScore: number
  obstacles: Obstacle[]
  timeLimit?: number
  speedMultiplier: number
}

export interface GameState {
  snake: Position[]
  direction: Direction
  food: Position
  score: number
  highScore: number
  isPlaying: boolean
  isPaused: boolean
  gameOver: boolean
  difficulty: Difficulty
  mode: GameMode
  currentLevel: number
  activePowerUps: { type: ItemType; remainingTime: number }[]
  skills: Skill[]
  obstacles: Obstacle[]
  powerUps: PowerUp[]
  combo: number
  isShielded: boolean
  isGhost: boolean
}

export const DIFFICULTY_SPEEDS: Record<Difficulty, number> = {
  easy: 200,
  medium: 150,
  hard: 100,
  extreme: 60,
}

export const GRID_SIZE = 25
export const CELL_SIZE = 24

export const LEVELS: Level[] = [
  {
    id: 1,
    name: '新手村',
    targetScore: 50,
    obstacles: [],
    speedMultiplier: 1,
  },
  {
    id: 2,
    name: '迷宫入口',
    targetScore: 100,
    obstacles: [
      { position: { x: 5, y: 5 }, type: 'wall' },
      { position: { x: 5, y: 6 }, type: 'wall' },
      { position: { x: 5, y: 7 }, type: 'wall' },
      { position: { x: 19, y: 17 }, type: 'wall' },
      { position: { x: 19, y: 18 }, type: 'wall' },
      { position: { x: 19, y: 19 }, type: 'wall' },
    ],
    speedMultiplier: 1.1,
  },
  {
    id: 3,
    name: '危险地带',
    targetScore: 150,
    obstacles: [
      { position: { x: 10, y: 10 }, type: 'spike' },
      { position: { x: 14, y: 14 }, type: 'spike' },
      { position: { x: 6, y: 18 }, type: 'spike' },
      { position: { x: 18, y: 6 }, type: 'spike' },
      { position: { x: 12, y: 5 }, type: 'wall' },
      { position: { x: 12, y: 6 }, type: 'wall' },
      { position: { x: 12, y: 7 }, type: 'wall' },
      { position: { x: 12, y: 17 }, type: 'wall' },
      { position: { x: 12, y: 18 }, type: 'wall' },
      { position: { x: 12, y: 19 }, type: 'wall' },
    ],
    speedMultiplier: 1.2,
  },
  {
    id: 4,
    name: '交叉路口',
    targetScore: 200,
    obstacles: [
      ...Array.from({ length: 7 }, (_, i) => ({ position: { x: 12, y: 3 + i }, type: 'wall' as const })),
      ...Array.from({ length: 7 }, (_, i) => ({ position: { x: 12, y: 15 + i }, type: 'wall' as const })),
      ...Array.from({ length: 5 }, (_, i) => ({ position: { x: 3 + i, y: 12 }, type: 'wall' as const })),
      ...Array.from({ length: 5 }, (_, i) => ({ position: { x: 17 + i, y: 12 }, type: 'wall' as const })),
      { position: { x: 6, y: 6 }, type: 'spike' },
      { position: { x: 18, y: 6 }, type: 'spike' },
      { position: { x: 6, y: 18 }, type: 'spike' },
      { position: { x: 18, y: 18 }, type: 'spike' },
    ],
    speedMultiplier: 1.3,
  },
  {
    id: 5,
    name: '终极挑战',
    targetScore: 300,
    obstacles: [
      ...Array.from({ length: 15 }, (_, i) => ({ position: { x: 5, y: 5 + i }, type: 'wall' as const })),
      ...Array.from({ length: 15 }, (_, i) => ({ position: { x: 19, y: 5 + i }, type: 'wall' as const })),
      ...Array.from({ length: 5 }, (_, i) => ({ position: { x: 10 + i, y: 8 }, type: 'wall' as const })),
      ...Array.from({ length: 5 }, (_, i) => ({ position: { x: 10 + i, y: 16 }, type: 'wall' as const })),
      { position: { x: 8, y: 12 }, type: 'spike' },
      { position: { x: 16, y: 12 }, type: 'spike' },
      { position: { x: 12, y: 5 }, type: 'spike' },
      { position: { x: 12, y: 19 }, type: 'spike' },
    ],
    speedMultiplier: 1.5,
    timeLimit: 120,
  },
]

export const ITEM_EFFECTS: Record<ItemType, { name: string; color: string; duration: number }> = {
  speed_boost: { name: '加速', color: 'neon-yellow', duration: 5000 },
  slow_motion: { name: '减速', color: 'neon-cyan', duration: 5000 },
  shield: { name: '护盾', color: 'neon-pink', duration: 8000 },
  double_points: { name: '双倍分数', color: 'neon-orange', duration: 10000 },
  shrink: { name: '缩小', color: 'neon-purple', duration: 0 },
}

export const SKILL_INFO: Record<SkillType, { name: string; description: string; cooldown: number; duration: number }> = {
  teleport: { name: '传送', description: '传送到随机位置', cooldown: 15000, duration: 0 },
  freeze: { name: '冰冻', description: '冻结所有障碍物', cooldown: 20000, duration: 5000 },
  ghost: { name: '幽灵', description: '穿透障碍物', cooldown: 25000, duration: 3000 },
  magnet: { name: '磁铁', description: '自动吸引食物', cooldown: 30000, duration: 5000 },
}
