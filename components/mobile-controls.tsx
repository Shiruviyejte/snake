'use client'

import { type Direction } from '@/lib/game-types'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'

interface MobileControlsProps {
  onDirectionChange: (direction: Direction) => void
  disabled?: boolean
}

export function MobileControls({ onDirectionChange, disabled }: MobileControlsProps) {
  return (
    <div className="grid grid-cols-3 gap-2 w-48 mx-auto mt-4 md:hidden">
      <div />
      <button
        onClick={() => onDirectionChange('UP')}
        disabled={disabled}
        className="p-4 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50"
        style={{
          background: 'linear-gradient(135deg, rgba(80, 250, 123, 0.2), rgba(0, 212, 255, 0.2))',
          border: '1px solid rgba(80, 250, 123, 0.3)',
          boxShadow: '0 0 15px rgba(80, 250, 123, 0.2)',
        }}
      >
        <ChevronUp className="w-8 h-8 mx-auto text-primary" />
      </button>
      <div />
      
      <button
        onClick={() => onDirectionChange('LEFT')}
        disabled={disabled}
        className="p-4 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50"
        style={{
          background: 'linear-gradient(135deg, rgba(80, 250, 123, 0.2), rgba(0, 212, 255, 0.2))',
          border: '1px solid rgba(80, 250, 123, 0.3)',
          boxShadow: '0 0 15px rgba(80, 250, 123, 0.2)',
        }}
      >
        <ChevronLeft className="w-8 h-8 mx-auto text-primary" />
      </button>
      
      <button
        onClick={() => onDirectionChange('DOWN')}
        disabled={disabled}
        className="p-4 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50"
        style={{
          background: 'linear-gradient(135deg, rgba(80, 250, 123, 0.2), rgba(0, 212, 255, 0.2))',
          border: '1px solid rgba(80, 250, 123, 0.3)',
          boxShadow: '0 0 15px rgba(80, 250, 123, 0.2)',
        }}
      >
        <ChevronDown className="w-8 h-8 mx-auto text-primary" />
      </button>
      
      <button
        onClick={() => onDirectionChange('RIGHT')}
        disabled={disabled}
        className="p-4 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50"
        style={{
          background: 'linear-gradient(135deg, rgba(80, 250, 123, 0.2), rgba(0, 212, 255, 0.2))',
          border: '1px solid rgba(80, 250, 123, 0.3)',
          boxShadow: '0 0 15px rgba(80, 250, 123, 0.2)',
        }}
      >
        <ChevronRight className="w-8 h-8 mx-auto text-primary" />
      </button>
    </div>
  )
}
