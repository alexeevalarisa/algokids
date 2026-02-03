"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Play, Trash2, Wrench, ArrowRight, GitBranch, Repeat, CircleDot, BookOpen, Gamepad2, XCircle, ChevronLeft, ChevronRight, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

interface Level4Props {
  onComplete: () => void
  isCompleted: boolean
}

type BlockType = "start" | "end" | "action" | "condition" | "loop"

interface Block {
  id: string
  type: BlockType
  label: string
}

const toolboxBlocks: Block[] = [
  { id: "start", type: "start", label: "Начало" },
  { id: "end", type: "end", label: "Конец" },
  { id: "step", type: "action", label: "Шаг вперёд" },
  { id: "turn", type: "action", label: "Повернуть" },
  { id: "jump", type: "action", label: "Прыгнуть" },
  { id: "wall", type: "condition", label: "Стена впереди?" },
  { id: "loop3", type: "loop", label: "Повторить 3 раза" },
]

const blockStyles: Record<BlockType, { bg: string; icon: typeof CircleDot }> = {
  start: { bg: "bg-accent", icon: CircleDot },
  end: { bg: "bg-accent", icon: CircleDot },
  action: { bg: "bg-chart-1", icon: ArrowRight },
  condition: { bg: "bg-secondary", icon: GitBranch },
  loop: { bg: "bg-chart-4", icon: Repeat },
}

interface RobotTask {
  id: number
  question: string
  type: "choice" | "robot_path" | "robot_grid"
  options: { value: string; label: string; icon?: string }[]
  correctAnswer: string
  explanation: string
  gridSetup?: {
    robotStart: { x: number; y: number; direction: "up" | "down" | "left" | "right" }
    target: { x: number; y: number }
    obstacles?: { x: number; y: number }[]
    size: number
  }
}

const tasks: RobotTask[] = [
  {
    id: 1,
    question: "Какой блок всегда стоит первым в алгоритме?",
    type: "choice",
    options: [
      { value: "start", label: "Начало", icon: "🟢" },
      { value: "action", label: "Действие", icon: "🔷" },
      { value: "end", label: "Конец", icon: "🔴" },
    ],
    correctAnswer: "start",
    explanation: "Каждый алгоритм начинается с блока «Начало»!"
  },
  {
    id: 2,
    question: "Какой блок используется для повторения действий?",
    type: "choice",
    options: [
      { value: "condition", label: "Условие (ромб)", icon: "♦️" },
      { value: "loop", label: "Цикл", icon: "🔄" },
      { value: "end", label: "Конец", icon: "🔴" },
    ],
    correctAnswer: "loop",
    explanation: "Цикл повторяет действия нужное количество раз!"
  },
  {
    id: 3,
    question: "Робот смотрит вправо. Какие команды приведут его к флажку? (2 шага вправо)",
    type: "robot_grid",
    options: [
      { value: "correct", label: "Вперёд → Вперёд" },
      { value: "wrong1", label: "Вперёд → Поворот → Вперёд" },
      { value: "wrong2", label: "Поворот → Вперёд → Вперёд" },
    ],
    correctAnswer: "correct",
    explanation: "Робот уже смотрит вправо, нужно просто пройти 2 шага вперёд!",
    gridSetup: {
      robotStart: { x: 0, y: 1, direction: "right" },
      target: { x: 2, y: 1 },
      size: 3
    }
  },
  {
    id: 4,
    question: "Робот смотрит вверх. Флажок справа. Что делать?",
    type: "robot_grid",
    options: [
      { value: "wrong1", label: "Вперёд → Вперёд" },
      { value: "correct", label: "Поворот вправо → Вперёд" },
      { value: "wrong2", label: "Поворот влево → Вперёд" },
    ],
    correctAnswer: "correct",
    explanation: "Нужно повернуться вправо, а потом идти вперёд!",
    gridSetup: {
      robotStart: { x: 1, y: 1, direction: "up" },
      target: { x: 2, y: 1 },
      size: 3
    }
  },
  {
    id: 5,
    question: "Робот должен обойти стену. Какой путь правильный?",
    type: "robot_grid",
    options: [
      { value: "wrong1", label: "Вперёд → Вперёд → Вперёд" },
      { value: "correct", label: "Вперёд → Поворот вправо → Вперёд → Поворот влево → Вперёд" },
      { value: "wrong2", label: "Поворот → Вперёд" },
    ],
    correctAnswer: "correct",
    explanation: "Чтобы обойти стену, нужно сделать поворот и обойти препятствие!",
    gridSetup: {
      robotStart: { x: 0, y: 2, direction: "right" },
      target: { x: 2, y: 2 },
      obstacles: [{ x: 1, y: 2 }],
      size: 3
    }
  },
  {
    id: 6,
    question: "Робот на старте. Сколько шагов до флажка по прямой?",
    type: "robot_grid",
    options: [
      { value: "wrong1", label: "2 шага" },
      { value: "correct", label: "3 шага" },
      { value: "wrong2", label: "4 шага" },
    ],
    correctAnswer: "correct",
    explanation: "Правильно! От старта до флажка ровно 3 шага!",
    gridSetup: {
      robotStart: { x: 0, y: 1, direction: "right" },
      target: { x: 3, y: 1 },
      size: 4
    }
  },
  {
    id: 7,
    question: "Робот идёт по лабиринту. Какой алгоритм поможет ему найти выход?",
    type: "choice",
    options: [
      { value: "correct", label: "Идти вперёд, если стена — повернуть" },
      { value: "wrong1", label: "Всегда идти только прямо" },
      { value: "wrong2", label: "Всегда поворачивать" },
    ],
    correctAnswer: "correct",
    explanation: "В лабиринте нужно проверять стены и поворачивать при необходимости!"
  },
  {
    id: 8,
    question: "Робот должен собрать 3 звезды на пути. Какую команду использовать?",
    type: "robot_path",
    options: [
      { value: "wrong1", label: "Вперёд → Вперёд → Вперёд" },
      { value: "correct", label: "Вперёд + Взять → Вперёд + Взять → Вперёд + Взять" },
      { value: "wrong2", label: "Взять → Взять → Взять" },
    ],
    correctAnswer: "correct",
    explanation: "Нужно и идти, и собирать звёзды на каждом шаге!"
  },
  {
    id: 9,
    question: "Робот должен пройти квадрат (4 стороны). Какой цикл использовать?",
    type: "choice",
    options: [
      { value: "wrong1", label: "Повторить 2 раза: Вперёд + Поворот" },
      { value: "correct", label: "Повторить 4 раза: Вперёд + Поворот вправо" },
      { value: "wrong2", label: "Повторить 8 раз: Вперёд" },
    ],
    correctAnswer: "correct",
    explanation: "У квадрата 4 стороны, значит нужно 4 раза пройти и повернуть!"
  },
  {
    id: 10,
    question: "Робот на поле 4x4. Где он окажется после: Вперёд → Вперёд → Поворот вправо → Вперёд?",
    type: "robot_grid",
    options: [
      { value: "wrong1", label: "В правом верхнем углу" },
      { value: "wrong2", label: "В левом нижнем углу" },
      { value: "correct", label: "В центре справа" },
    ],
    correctAnswer: "correct",
    explanation: "Робот прошёл 2 клетки вверх, повернул вправо и прошёл 1 клетку!",
    gridSetup: {
      robotStart: { x: 1, y: 3, direction: "up" },
      target: { x: 2, y: 1 },
      size: 4
    }
  },
]

function RobotGrid({ setup }: { setup: NonNullable<RobotTask["gridSetup"]> }) {
  const { robotStart, target, obstacles = [], size } = setup
  
  const getDirectionArrow = (dir: string) => {
    switch (dir) {
      case "up": return "^"
      case "down": return "v"
      case "left": return "<"
      case "right": return ">"
      default: return ">"
    }
  }

  return (
    <div className="bg-muted/50 p-4 rounded-xl mb-4">
      <p className="text-xs text-muted-foreground mb-3 text-center font-medium">Поле робота:</p>
      <div 
        className="grid gap-1 mx-auto" 
        style={{ 
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          maxWidth: `${size * 52}px`
        }}
      >
        {Array.from({ length: size * size }).map((_, i) => {
          const x = i % size
          const y = Math.floor(i / size)
          const isRobot = x === robotStart.x && y === robotStart.y
          const isTarget = x === target.x && y === target.y
          const isObstacle = obstacles.some(o => o.x === x && o.y === y)

          return (
            <div
              key={i}
              className={cn(
                "w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center text-lg font-bold transition-all border-2",
                isRobot && "bg-primary text-primary-foreground border-primary",
                isTarget && !isRobot && "bg-accent text-accent-foreground border-accent",
                isObstacle && "bg-foreground/80 text-background border-foreground/80",
                !isRobot && !isTarget && !isObstacle && "bg-card border-border"
              )}
            >
              {isRobot && (
                <span className="flex flex-col items-center">
                  <span className="text-xs">{getDirectionArrow(robotStart.direction)}</span>
                  <span className="text-sm">{"R"}</span>
                </span>
              )}
              {isTarget && !isRobot && "F"}
              {isObstacle && "X"}
            </div>
          )
        })}
      </div>
      <div className="flex justify-center gap-4 mt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="w-4 h-4 bg-primary rounded text-[10px] flex items-center justify-center text-primary-foreground font-bold">R</span>
          Робот
        </span>
        <span className="flex items-center gap-1">
          <span className="w-4 h-4 bg-accent rounded text-[10px] flex items-center justify-center text-accent-foreground font-bold">F</span>
          Флажок
        </span>
        <span className="flex items-center gap-1">
          <span className="w-4 h-4 bg-foreground/80 rounded text-[10px] flex items-center justify-center text-background font-bold">X</span>
          Стена
        </span>
      </div>
    </div>
  )
}

export function Level4Workshop({ onComplete, isCompleted }: Level4Props) {
  const [activeTab, setActiveTab] = useState("theory")
  const [canvas, setCanvas] = useState<Block[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [robotPosition, setRobotPosition] = useState(0)
  const [showWorkshopSuccess, setShowWorkshopSuccess] = useState(false)
  
  const [currentTask, setCurrentTask] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [showResult, setShowResult] = useState(false)
  const [completedTasks, setCompletedTasks] = useState<Set<number>>(new Set())
  const [allTasksCompleted, setAllTasksCompleted] = useState(false)

  const task = tasks[currentTask]
  const progress = (completedTasks.size / tasks.length) * 100

  const addBlock = (block: Block) => {
    const newBlock = { ...block, id: `${block.id}-${Date.now()}` }
    setCanvas((prev) => [...prev, newBlock])
  }

  const removeBlock = (id: string) => {
    setCanvas((prev) => prev.filter((b) => b.id !== id))
  }

  const clearCanvas = () => {
    setCanvas([])
    setRobotPosition(0)
    setShowWorkshopSuccess(false)
  }

  const runRobot = async () => {
    if (canvas.length === 0) return
    
    setIsRunning(true)
    setRobotPosition(0)
    setShowWorkshopSuccess(false)

    for (let i = 0; i < canvas.length; i++) {
      setRobotPosition(i)
      await new Promise((resolve) => setTimeout(resolve, 500))
    }

    const hasStart = canvas.some((b) => b.type === "start")
    const hasEnd = canvas.some((b) => b.type === "end")
    const hasActions = canvas.some((b) => b.type === "action")

    if (hasStart && hasEnd && hasActions) {
      setShowWorkshopSuccess(true)
    }

    setIsRunning(false)
  }

  const handleCheck = () => {
    setShowResult(true)
    if (selectedAnswer === task.correctAnswer) {
      const newCompleted = new Set(completedTasks)
      newCompleted.add(currentTask)
      setCompletedTasks(newCompleted)
      
      if (newCompleted.size === tasks.length) {
        setAllTasksCompleted(true)
        onComplete()
      }
    }
  }

  const nextTask = () => {
    if (currentTask < tasks.length - 1) {
      setCurrentTask(currentTask + 1)
      setSelectedAnswer("")
      setShowResult(false)
    }
  }

  const prevTask = () => {
    if (currentTask > 0) {
      setCurrentTask(currentTask - 1)
      setSelectedAnswer("")
      setShowResult(false)
    }
  }

  const resetTask = () => {
    setSelectedAnswer("")
    setShowResult(false)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-chart-4 p-2 rounded-xl">
            <Wrench className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
            Уровень 4: Мастерская
          </h2>
          {isCompleted && (
            <CheckCircle2 className="w-6 h-6 text-accent" />
          )}
        </div>
        <p className="text-muted-foreground">
          Собери свой алгоритм для робота!
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6 h-14 bg-muted">
          <TabsTrigger value="theory" className="flex items-center gap-2 text-base data-[state=active]:bg-chart-4 data-[state=active]:text-white">
            <BookOpen className="w-4 h-4" />
            Теория
          </TabsTrigger>
          <TabsTrigger value="workshop" className="flex items-center gap-2 text-base data-[state=active]:bg-chart-4 data-[state=active]:text-white">
            <Wrench className="w-4 h-4" />
            Мастерская
          </TabsTrigger>
          <TabsTrigger value="tasks" className="flex items-center gap-2 text-base data-[state=active]:bg-chart-4 data-[state=active]:text-white">
            <Gamepad2 className="w-4 h-4" />
            Задания ({completedTasks.size}/{tasks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="theory">
          <Card className="border-2 border-chart-4/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl">
                <Wrench className="w-8 h-8 text-chart-4" />
                Как собрать алгоритм?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-chart-4/10 p-6 rounded-2xl">
                <p className="text-lg leading-relaxed">
                  Теперь ты знаешь все основные блоки! Пора собрать свой первый алгоритм.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-accent/10 p-4 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-accent p-2 rounded-lg">
                      <CircleDot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold">Начало / Конец</p>
                      <p className="text-sm text-muted-foreground">Овал — начинает и заканчивает алгоритм</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-chart-1/10 p-4 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-chart-1 p-2 rounded-lg">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold">Действие</p>
                      <p className="text-sm text-muted-foreground">Прямоугольник — выполняет действие</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-secondary/10 p-4 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-secondary p-2 rounded-lg">
                      <GitBranch className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold">Условие</p>
                      <p className="text-sm text-muted-foreground">Ромб — выбирает путь «Да» или «Нет»</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-chart-4/10 p-4 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-chart-4 p-2 rounded-lg">
                      <Repeat className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold">Цикл</p>
                      <p className="text-sm text-muted-foreground">Повторяет действия несколько раз</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-xl">
                <p className="text-sm text-muted-foreground text-center">
                  <strong>Правило:</strong> Каждый алгоритм начинается с «Начало» и заканчивается «Конец».
                </p>
              </div>
              
              <Button 
                onClick={() => setActiveTab("workshop")} 
                className="w-full h-12 text-lg bg-chart-4 hover:bg-chart-4/90 text-white"
              >
                Перейти в Мастерскую
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workshop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-3 border-2 border-chart-4/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  {"🧰"} Блоки
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {toolboxBlocks.map((block) => {
                  const style = blockStyles[block.type]
                  const Icon = style.icon
                  return (
                    <button
                      key={block.id}
                      onClick={() => addBlock(block)}
                      className={cn(
                        "w-full p-3 rounded-xl flex items-center gap-3 transition-all hover:scale-105 hover:shadow-lg text-white font-medium",
                        style.bg
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm">{block.label}</span>
                    </button>
                  )
                })}
              </CardContent>
            </Card>

            <Card className="lg:col-span-6 border-2 border-chart-4/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center justify-between">
                  <span className="flex items-center gap-2">{"📋"} Твой алгоритм</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearCanvas}
                    className="text-destructive hover:text-destructive bg-transparent"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Очистить
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="min-h-[400px] bg-muted/50 rounded-xl p-4 border-2 border-dashed border-border">
                  {canvas.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-muted-foreground">
                      <p className="text-center">
                        Нажми на блоки слева,<br />чтобы добавить их сюда!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {canvas.map((block, index) => {
                        const style = blockStyles[block.type]
                        const Icon = style.icon
                        const isActive = isRunning && index === robotPosition
                        
                        return (
                          <div
                            key={block.id}
                            className={cn(
                              "flex items-center gap-2 transition-all",
                              isActive && "scale-110"
                            )}
                          >
                            <div className={cn(
                              "flex-1 p-3 rounded-xl flex items-center gap-3 text-white font-medium shadow transition-all",
                              style.bg,
                              isActive && "ring-4 ring-white shadow-xl"
                            )}>
                              <Icon className="w-5 h-5" />
                              <span>{block.label}</span>
                              {isActive && <span className="ml-auto text-xl">{"🤖"}</span>}
                            </div>
                            {!isRunning && (
                              <button
                                onClick={() => removeBlock(block.id)}
                                className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                {showWorkshopSuccess && (
                  <div className="mt-4 p-4 bg-accent/20 rounded-xl flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-accent" />
                    <p className="font-medium">{"Отлично! Робот прошёл твой алгоритм! 🎉"}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="lg:col-span-3 border-2 border-chart-4/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  {"🎯"} Задание
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-chart-4/10 p-4 rounded-xl">
                  <p className="text-sm leading-relaxed">
                    <strong>Робот должен пройти путь!</strong>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Собери алгоритм из блоков:
                  </p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                    <li>{"✓ Начало"}</li>
                    <li>{"✓ Действия (шаги, прыжки)"}</li>
                    <li>{"✓ Конец"}</li>
                  </ul>
                </div>

                <div className="bg-muted p-4 rounded-xl">
                  <p className="text-xs text-muted-foreground mb-2 text-center">Путь робота:</p>
                  <div className="flex justify-center gap-1">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          "w-8 h-8 rounded flex items-center justify-center text-lg transition-all",
                          i === 0 && "bg-accent text-accent-foreground",
                          i === 4 && "bg-accent text-accent-foreground",
                          i > 0 && i < 4 && "bg-chart-1/30"
                        )}
                      >
                        {i === 0 && "🚀"}
                        {i === 4 && "🏁"}
                        {i > 0 && i < 4 && "·"}
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={runRobot}
                  disabled={canvas.length === 0 || isRunning}
                  className="w-full h-14 text-lg bg-accent hover:bg-accent/90 text-white"
                >
                  <Play className="w-5 h-5 mr-2" />
                  {isRunning ? "Робот идёт..." : "ЗАПУСТИТЬ РОБОТА"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tasks">
          <Card className="border-2 border-chart-4/30">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Gamepad2 className="w-6 h-6 text-chart-4" />
                  Задание {currentTask + 1} из {tasks.length}
                </CardTitle>
                <div className="flex items-center gap-2">
                  {completedTasks.has(currentTask) && (
                    <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Выполнено
                    </span>
                  )}
                </div>
              </div>
              <Progress value={progress} className="h-3" />
            </CardHeader>
            <CardContent className="space-y-6">
              {allTasksCompleted ? (
                <div className="text-center py-8 space-y-4">
                  <Trophy className="w-20 h-20 text-chart-4 mx-auto" />
                  <h3 className="text-2xl font-bold text-foreground">Поздравляем!</h3>
                  <p className="text-lg text-muted-foreground">
                    Ты прошёл все задания и стал мастером алгоритмов!
                  </p>
                  <p className="text-muted-foreground">
                    Теперь ты можешь создавать свои алгоритмы!
                  </p>
                </div>
              ) : (
                <>
                  <div className="bg-chart-4/10 p-6 rounded-2xl">
                    <p className="text-lg font-medium">{task.question}</p>
                  </div>

                  {task.gridSetup && <RobotGrid setup={task.gridSetup} />}

                  <div className="grid grid-cols-1 gap-3">
                    {task.options.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSelectedAnswer(option.value)
                          setShowResult(false)
                        }}
                        className={cn(
                          "p-4 rounded-2xl border-2 transition-all text-left flex items-center gap-3",
                          selectedAnswer === option.value 
                            ? "border-chart-4 bg-chart-4/20 ring-2 ring-chart-4" 
                            : "border-border hover:border-chart-4/50"
                        )}
                      >
                        {option.icon && <span className="text-2xl">{option.icon}</span>}
                        <p className="font-medium">{option.label}</p>
                      </button>
                    ))}
                  </div>

                  {showResult && (
                    <div className={cn(
                      "p-4 rounded-xl flex items-center gap-3",
                      selectedAnswer === task.correctAnswer ? "bg-accent/20" : "bg-destructive/20"
                    )}>
                      {selectedAnswer === task.correctAnswer ? (
                        <>
                          <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                          <p className="font-medium">Правильно! {task.explanation}</p>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-6 h-6 text-destructive flex-shrink-0" />
                          <p className="font-medium">Попробуй ещё раз!</p>
                        </>
                      )}
                    </div>
                  )}

                  <div className="flex gap-4">
                    <Button
                      onClick={prevTask}
                      disabled={currentTask === 0}
                      variant="outline"
                      className="h-12 bg-transparent"
                    >
                      <ChevronLeft className="w-5 h-5 mr-1" />
                      Назад
                    </Button>
                    
                    {!showResult || selectedAnswer !== task.correctAnswer ? (
                      <Button
                        onClick={handleCheck}
                        disabled={!selectedAnswer}
                        className="flex-1 h-12 text-lg bg-chart-4 hover:bg-chart-4/90 text-white"
                      >
                        Проверить
                      </Button>
                    ) : (
                      <Button
                        onClick={nextTask}
                        disabled={currentTask === tasks.length - 1}
                        className="flex-1 h-12 text-lg bg-accent hover:bg-accent/90 text-white"
                      >
                        Следующее задание
                        <ChevronRight className="w-5 h-5 ml-1" />
                      </Button>
                    )}
                    
                    {showResult && selectedAnswer !== task.correctAnswer && (
                      <Button
                        onClick={resetTask}
                        variant="outline"
                        className="h-12 bg-transparent"
                      >
                        Сбросить
                      </Button>
                    )}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
