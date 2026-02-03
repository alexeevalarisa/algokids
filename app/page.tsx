"use client"

import { useState } from "react"
import { Sidebar } from "@/components/algo-kids/sidebar"
import { MobileNav } from "@/components/algo-kids/mobile-nav"
import { LevelContent } from "@/components/algo-kids/level-content"
import { Header } from "@/components/algo-kids/header"

export type LevelId = 1 | 2 | 3 | 4

export interface LevelProgress {
  [key: number]: {
    unlocked: boolean
    completed: boolean
  }
}

export default function AlgoKidsPage() {
  const [currentLevel, setCurrentLevel] = useState<LevelId>(1)
  const [progress, setProgress] = useState<LevelProgress>({
    1: { unlocked: true, completed: false },
    2: { unlocked: true, completed: false },
    3: { unlocked: true, completed: false },
    4: { unlocked: true, completed: false },
  })

  const handleLevelComplete = (levelId: LevelId) => {
    setProgress((prev) => ({
      ...prev,
      [levelId]: { ...prev[levelId], completed: true }
    }))
  }

  const handleSelectLevel = (levelId: LevelId) => {
    setCurrentLevel(levelId)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <MobileNav
        currentLevel={currentLevel}
        progress={progress}
        onSelectLevel={handleSelectLevel}
      />
      <div className="flex">
        <Sidebar
          currentLevel={currentLevel}
          progress={progress}
          onSelectLevel={handleSelectLevel}
        />
        <main className="flex-1 p-6 lg:p-8">
          <LevelContent
            levelId={currentLevel}
            onComplete={() => handleLevelComplete(currentLevel)}
            isCompleted={progress[currentLevel].completed}
          />
        </main>
      </div>
    </div>
  )
}
