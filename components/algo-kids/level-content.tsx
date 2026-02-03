"use client"

import type { LevelId } from "@/app/page"
import { Level1Linear } from "./levels/level-1-linear"
import { Level2Conditional } from "./levels/level-2-conditional"
import { Level3Loops } from "./levels/level-3-loops"
import { Level4Workshop } from "./levels/level-4-workshop"

interface LevelContentProps {
  levelId: LevelId
  onComplete: () => void
  isCompleted: boolean
}

export function LevelContent({ levelId, onComplete, isCompleted }: LevelContentProps) {
  switch (levelId) {
    case 1:
      return <Level1Linear onComplete={onComplete} isCompleted={isCompleted} />
    case 2:
      return <Level2Conditional onComplete={onComplete} isCompleted={isCompleted} />
    case 3:
      return <Level3Loops onComplete={onComplete} isCompleted={isCompleted} />
    case 4:
      return <Level4Workshop onComplete={onComplete} isCompleted={isCompleted} />
    default:
      return null
  }
}
