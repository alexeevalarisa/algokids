"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Gamepad2, CheckCircle2, XCircle, ArrowDown, Repeat, RotateCcw, ChevronLeft, ChevronRight, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

interface Level3Props {
  onComplete: () => void
  isCompleted: boolean
}

interface Task {
  id: number
  question: string
  type: "number" | "flowchart" | "choice"
  options: { value: string; label: string; icon?: string }[]
  correctAnswer: string
  explanation: string
  loopInfo?: { action: string; times: number; icon: string }
  flowchartOptions?: { value: string; condition: string; action: string; times: string }[]
}

const tasks: Task[] = [
  {
    id: 1,
    question: "Сколько раз робот прыгнет?",
    type: "number",
    loopInfo: { action: "Прыгнуть", times: 5, icon: "🤖" },
    options: [
      { value: "3", label: "3" },
      { value: "4", label: "4" },
      { value: "5", label: "5" },
      { value: "10", label: "10" },
    ],
    correctAnswer: "5",
    explanation: "Цикл повторяется 5 раз — значит 5 прыжков!"
  },
  {
    id: 2,
    question: "Выбери правильную блок-схему для «Прыгнуть 3 раза»:",
    type: "flowchart",
    options: [],
    correctAnswer: "b",
    explanation: "Пока счётчик меньше 3, робот прыгает!",
    flowchartOptions: [
      { value: "a", condition: "Счётчик < 5?", action: "Прыгнуть", times: "Повтор 5 раз" },
      { value: "b", condition: "Счётчик < 3?", action: "Прыгнуть", times: "Повтор 3 раза" },
      { value: "c", condition: "Счётчик < 3?", action: "Сидеть", times: "Повтор 3 раза" },
    ]
  },
  {
    id: 3,
    question: "Кот бегает по кругу, пока не устанет. Сколько кругов он пробежит?",
    type: "choice",
    loopInfo: { action: "Бежать круг", times: 0, icon: "🐱" },
    options: [
      { value: "unknown", label: "Неизвестно, пока не устанет" },
      { value: "5", label: "Ровно 5" },
      { value: "10", label: "Ровно 10" },
    ],
    correctAnswer: "unknown",
    explanation: "Это цикл с условием! Мы не знаем заранее, сколько раз он выполнится."
  },
  {
    id: 4,
    question: "Что делает цикл в алгоритме?",
    type: "choice",
    options: [
      { value: "repeat", label: "Повторяет действия несколько раз" },
      { value: "choice", label: "Выбирает между двумя путями" },
      { value: "end", label: "Заканчивает алгоритм" },
    ],
    correctAnswer: "repeat",
    explanation: "Цикл нужен, чтобы повторять действия много раз!"
  },
  {
    id: 5,
    question: "Сколько ложек супа съест мальчик, если в тарелке 4 ложки?",
    type: "number",
    loopInfo: { action: "Съесть ложку супа", times: 4, icon: "🍽️" },
    options: [
      { value: "1", label: "1" },
      { value: "3", label: "3" },
      { value: "4", label: "4" },
      { value: "5", label: "5" },
    ],
    correctAnswer: "4",
    explanation: "Цикл повторяется пока есть суп — 4 ложки!"
  },
]

export function Level3Loops({ onComplete, isCompleted }: Level3Props) {
  const [activeTab, setActiveTab] = useState("theory")
  const [currentTask, setCurrentTask] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [showResult, setShowResult] = useState(false)
  const [completedTasks, setCompletedTasks] = useState<Set<number>>(new Set())
  const [allTasksCompleted, setAllTasksCompleted] = useState(false)

  const task = tasks[currentTask]
  const progress = (completedTasks.size / tasks.length) * 100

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
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-accent p-2 rounded-xl">
            <Repeat className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
            Уровень 3: Циклы
          </h2>
          {isCompleted && (
            <CheckCircle2 className="w-6 h-6 text-accent" />
          )}
        </div>
        <p className="text-muted-foreground">
          Узнай, как повторять действия!
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 h-14 bg-muted">
          <TabsTrigger value="theory" className="flex items-center gap-2 text-base data-[state=active]:bg-accent data-[state=active]:text-white">
            <BookOpen className="w-4 h-4" />
            Теория
          </TabsTrigger>
          <TabsTrigger value="tasks" className="flex items-center gap-2 text-base data-[state=active]:bg-accent data-[state=active]:text-white">
            <Gamepad2 className="w-4 h-4" />
            Задания ({completedTasks.size}/{tasks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="theory">
          <Card className="border-2 border-accent/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl">
                <RotateCcw className="w-8 h-8 text-accent" />
                Что такое цикл?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-accent/10 p-6 rounded-2xl">
                <p className="text-lg leading-relaxed">
                  <strong>Цикл</strong> — это когда мы делаем одно и то же много раз,
                  пока не закончим или пока условие верно.
                </p>
              </div>
              
              <div className="bg-chart-1/10 p-6 rounded-2xl">
                <h4 className="font-bold mb-4 text-lg">Примеры циклов в жизни:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-card p-4 rounded-xl shadow text-center">
                    <div className="text-4xl mb-2">{"🏃"}</div>
                    <p className="font-medium">Бежать 5 кругов</p>
                    <p className="text-xs text-muted-foreground mt-1">Повторяем «бежать круг» 5 раз</p>
                  </div>
                  <div className="bg-card p-4 rounded-xl shadow text-center">
                    <div className="text-4xl mb-2">{"🧱"}</div>
                    <p className="font-medium">Строить башню</p>
                    <p className="text-xs text-muted-foreground mt-1">Ставим кубики пока не построим</p>
                  </div>
                  <div className="bg-card p-4 rounded-xl shadow text-center">
                    <div className="text-4xl mb-2">{"🍽️"}</div>
                    <p className="font-medium">Есть суп</p>
                    <p className="text-xs text-muted-foreground mt-1">Берём ложку пока тарелка не пустая</p>
                  </div>
                </div>
              </div>

              <Card className="border-2 border-chart-4/30">
                <CardHeader>
                  <CardTitle className="text-lg">Блок-схема: Прыгаем 3 раза</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center gap-2 py-4">
                    <div className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-bold shadow-lg">
                      Начало
                    </div>
                    <ArrowDown className="w-6 h-6 text-accent" />
                    
                    <div className="bg-chart-1 text-white px-6 py-3 rounded-xl font-medium shadow-lg text-center">
                      Счётчик = 0
                    </div>
                    <ArrowDown className="w-6 h-6 text-accent" />
                    
                    <div className="border-4 border-chart-4 border-dashed rounded-2xl p-4 relative">
                      <div className="absolute -top-3 left-4 bg-chart-4 text-white px-3 py-1 rounded-full text-xs font-bold">
                        ЦИКЛ
                      </div>
                      
                      <div className="flex flex-col items-center gap-2 pt-2">
                        <div className="bg-secondary text-white w-44 h-20 flex items-center justify-center font-medium shadow-lg text-center text-sm"
                          style={{
                            clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)"
                          }}
                        >
                          {'Счётчик < 3?'}
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-bold">Да</span>
                        </div>
                        
                        <ArrowDown className="w-6 h-6 text-accent" />
                        
                        <div className="bg-chart-1 text-white px-6 py-3 rounded-xl font-medium shadow-lg text-center">
                          {"Прыгнуть! 🦘"}
                        </div>
                        <ArrowDown className="w-6 h-6 text-accent" />
                        
                        <div className="bg-chart-1 text-white px-6 py-3 rounded-xl font-medium shadow-lg text-center">
                          Счётчик + 1
                        </div>
                        
                        <div className="flex items-center gap-2 text-chart-4">
                          <RotateCcw className="w-5 h-5" />
                          <span className="text-xs">назад к условию</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-bold">Нет</span>
                    </div>
                    <ArrowDown className="w-6 h-6 text-accent" />
                    
                    <div className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-bold shadow-lg">
                      Конец
                    </div>
                  </div>
                  
                  <div className="mt-6 bg-muted p-4 rounded-xl">
                    <p className="text-sm text-muted-foreground text-center">
                      Цикл повторяется, пока условие «Да». Когда становится «Нет» — выходим из цикла.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-muted p-4 rounded-xl flex items-center justify-center gap-4">
                <Repeat className="w-8 h-8 text-accent" />
                <p className="text-sm text-muted-foreground">
                  Циклическая стрелка означает возврат к предыдущему шагу.
                </p>
              </div>
              
              <Button 
                onClick={() => setActiveTab("tasks")} 
                className="w-full h-12 text-lg bg-accent hover:bg-accent/90 text-white"
              >
                Перейти к заданиям
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks">
          <Card className="border-2 border-accent/30">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Gamepad2 className="w-6 h-6 text-accent" />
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
                  <Trophy className="w-20 h-20 text-accent mx-auto" />
                  <h3 className="text-2xl font-bold text-foreground">Поздравляем!</h3>
                  <p className="text-lg text-muted-foreground">
                    Ты прошёл все задания уровня 3!
                  </p>
                  <p className="text-muted-foreground">
                    Теперь ты знаешь, как работают циклы!
                  </p>
                </div>
              ) : (
                <>
                  {task.loopInfo && (
                    <div className="bg-accent/10 p-6 rounded-2xl">
                      <p className="text-lg font-medium mb-4">У робота такой цикл:</p>
                      <div className="bg-card p-4 rounded-xl shadow text-center space-y-2">
                        {task.loopInfo.times > 0 && (
                          <p className="font-mono text-sm bg-muted px-3 py-1 rounded inline-block">
                            Повторить {task.loopInfo.times} раз:
                          </p>
                        )}
                        <p className="text-2xl">{task.loopInfo.icon} {task.loopInfo.action}</p>
                      </div>
                    </div>
                  )}

                  <div className="bg-accent/10 p-6 rounded-2xl">
                    <p className="text-lg font-medium">{task.question}</p>
                  </div>

                  {task.type === "number" && (
                    <div className="grid grid-cols-4 gap-3">
                      {task.options.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSelectedAnswer(option.value)
                            setShowResult(false)
                          }}
                          className={cn(
                            "p-6 rounded-2xl border-2 transition-all hover:scale-105 text-2xl font-bold",
                            selectedAnswer === option.value 
                              ? "border-accent bg-accent/20 ring-2 ring-accent" 
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {task.type === "choice" && (
                    <div className="grid grid-cols-1 gap-3">
                      {task.options.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSelectedAnswer(option.value)
                            setShowResult(false)
                          }}
                          className={cn(
                            "p-4 rounded-2xl border-2 transition-all text-left",
                            selectedAnswer === option.value 
                              ? "border-accent bg-accent/20 ring-2 ring-accent" 
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <p className="font-medium">{option.label}</p>
                        </button>
                      ))}
                    </div>
                  )}

                  {task.type === "flowchart" && task.flowchartOptions && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {task.flowchartOptions.map((flowchart) => (
                        <button
                          key={flowchart.value}
                          onClick={() => {
                            setSelectedAnswer(flowchart.value)
                            setShowResult(false)
                          }}
                          className={cn(
                            "p-4 rounded-2xl border-2 transition-all text-left",
                            selectedAnswer === flowchart.value 
                              ? "border-accent bg-accent/10 ring-2 ring-accent" 
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <div className="text-center mb-2 font-bold text-lg text-accent">
                            {flowchart.value.toUpperCase()}
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-bold">
                              Начало
                            </div>
                            <ArrowDown className="w-3 h-3 text-accent" />
                            <div className="border-2 border-chart-4 border-dashed rounded-lg p-2 relative w-full">
                              <div className="absolute -top-2 left-2 bg-chart-4 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                                {flowchart.times}
                              </div>
                              <div className="flex flex-col items-center gap-1 pt-2">
                                <div className="bg-secondary text-white w-20 h-10 flex items-center justify-center text-[10px] font-medium shadow text-center"
                                  style={{
                                    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)"
                                  }}
                                >
                                  {flowchart.condition}
                                </div>
                                <ArrowDown className="w-3 h-3 text-accent" />
                                <div className="bg-chart-1 text-white px-2 py-1 rounded text-[10px] font-medium text-center">
                                  {flowchart.action}
                                </div>
                                <RotateCcw className="w-3 h-3 text-chart-4" />
                              </div>
                            </div>
                            <ArrowDown className="w-3 h-3 text-accent" />
                            <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-bold">
                              Конец
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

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
                        className="flex-1 h-12 text-lg bg-accent hover:bg-accent/90 text-white"
                      >
                        Проверить
                      </Button>
                    ) : (
                      <Button
                        onClick={nextTask}
                        disabled={currentTask === tasks.length - 1}
                        className="flex-1 h-12 text-lg bg-chart-1 hover:bg-chart-1/90 text-white"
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
