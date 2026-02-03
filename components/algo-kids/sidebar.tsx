"use client"

import { cn } from "@/lib/utils"
import { CheckCircle2, ArrowRight, GitBranch, Repeat, Wrench } from "lucide-react"
import type { LevelId, LevelProgress } from "@/app/page"

interface SidebarProps {
  currentLevel: LevelId
  progress: LevelProgress
  onSelectLevel: (level: LevelId) => void
}

const levels = [
  {
    id: 1 as LevelId,
    title: "Линейный алгоритм",
    icon: ArrowRight,
    color: "bg-chart-1",
  },
  {
    id: 2 as LevelId,
    title: "Условный оператор",
    icon: GitBranch,
    color: "bg-secondary",
  },
  {
    id: 3 as LevelId,
    title: "Циклы",
    icon: Repeat,
    color: "bg-accent",
  },
  {
    id: 4 as LevelId,
    title: "Мастерская",
    icon: Wrench,
    color: "bg-chart-4",
  },
]

export function Sidebar({ currentLevel, progress, onSelectLevel }: SidebarProps) {
  return (
    <aside className="w-64 lg:w-72 bg-sidebar text-sidebar-foreground min-h-[calc(100vh-68px)] p-4 hidden md:block">
      <h2 className="text-lg font-bold mb-4 px-2">Уровни</h2>
      <nav className="space-y-2">
        {levels.map((level) => {
          const isCompleted = progress[level.id].completed
          const isCurrent = currentLevel === level.id
          const Icon = level.icon

          return (
            <button
              key={level.id}
              onClick={() => onSelectLevel(level.id)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left",
                isCurrent && "bg-sidebar-accent ring-2 ring-sidebar-ring scale-[1.02]",
                !isCurrent && "hover:bg-sidebar-accent/50"
              )}
            >
              <div className={cn("p-2 rounded-lg", level.color)}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">Уровень {level.id}</span>
                  {isCompleted && <CheckCircle2 className="w-4 h-4 text-accent" />}
                </div>
                <span className="text-xs text-sidebar-foreground/80">{level.title}</span>
              </div>
            </button>
          )
        })}
      </nav>
      
      <div className="mt-8 p-4 bg-sidebar-accent/30 rounded-xl">
        <p className="text-xs text-sidebar-foreground/80">
          Пройди все уровни, чтобы стать мастером алгоритмов!
        </p>
      </div>
    </aside>
  )
}
