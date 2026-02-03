"use client"

import { cn } from "@/lib/utils"
import { CheckCircle2, ArrowRight, GitBranch, Repeat, Wrench } from "lucide-react"
import type { LevelId, LevelProgress } from "@/app/page"

interface MobileNavProps {
  currentLevel: LevelId
  progress: LevelProgress
  onSelectLevel: (level: LevelId) => void
}

const levels = [
  { id: 1 as LevelId, icon: ArrowRight, color: "bg-chart-1" },
  { id: 2 as LevelId, icon: GitBranch, color: "bg-secondary" },
  { id: 3 as LevelId, icon: Repeat, color: "bg-accent" },
  { id: 4 as LevelId, icon: Wrench, color: "bg-chart-4" },
]

export function MobileNav({ currentLevel, progress, onSelectLevel }: MobileNavProps) {
  return (
    <div className="md:hidden bg-card border-b border-border p-3">
      <div className="flex justify-center gap-2">
        {levels.map((level) => {
          const isCompleted = progress[level.id].completed
          const isCurrent = currentLevel === level.id
          const Icon = level.icon

          return (
            <button
              key={level.id}
              onClick={() => onSelectLevel(level.id)}
              className={cn(
                "relative p-3 rounded-xl transition-all",
                isCurrent && "ring-2 ring-ring scale-110",
                level.color
              )}
            >
              <Icon className="w-5 h-5 text-white" />
              {isCompleted && (
                <CheckCircle2 className="absolute -top-1 -right-1 w-4 h-4 text-accent bg-background rounded-full" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
