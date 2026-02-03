"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Gamepad2, CheckCircle2, XCircle, ArrowDown, GitBranch, ChevronLeft, ChevronRight, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

interface Level2Props {
  onComplete: () => void
  isCompleted: boolean
}

interface Task {
  id: number
  question: string
  type: "choice" | "flowchart" | "scenario"
  options: { value: string; label: string; icon?: string }[]
  correctAnswer: string
  explanation: string
  scenario?: { condition: string; icon: string }
  flowchartOptions?: { value: string; condition: string; yesAction: string; noAction: string }[]
}

const tasks: Task[] = [
  {
    id: 1,
    question: "На улице холодно. Какое действие выбрать?",
    type: "scenario",
    scenario: { condition: "На улице холодно", icon: "🌡️" },
    options: [
      { value: "coat", label: "Надеть куртку", icon: "🧥" },
      { value: "shorts", label: "Надеть шорты", icon: "🩳" },
      { value: "icecream", label: "Съесть мороженое", icon: "🍦" },
    ],
    correctAnswer: "coat",
    explanation: "Когда холодно — нужна куртка!"
  },
  {
    id: 2,
    question: "Выбери правильную блок-схему для ситуации «Идёт ли дождь?»:",
    type: "flowchart",
    options: [],
    correctAnswer: "a",
    explanation: "Если дождь — берём зонт, если нет — кепку!",
    flowchartOptions: [
      { value: "a", condition: "Идёт дождь?", yesAction: "Взять зонт", noAction: "Надеть кепку" },
      { value: "b", condition: "Идёт дождь?", yesAction: "Надеть кепку", noAction: "Взять зонт" },
      { value: "c", condition: "Хочу есть?", yesAction: "Взять зонт", noAction: "Надеть кепку" },
    ]
  },
  {
    id: 3,
    question: "Ты хочешь пить. Есть ли у тебя стакан?",
    type: "scenario",
    scenario: { condition: "Хочу пить, стакан есть", icon: "🥛" },
    options: [
      { value: "drink", label: "Налить воду и выпить", icon: "💧" },
      { value: "find", label: "Искать стакан", icon: "🔍" },
      { value: "sleep", label: "Лечь спать", icon: "😴" },
    ],
    correctAnswer: "drink",
    explanation: "Если стакан есть — можно сразу налить воду!"
  },
  {
    id: 4,
    question: "Выбери правильную блок-схему: «Светофор для пешехода»",
    type: "flowchart",
    options: [],
    correctAnswer: "b",
    explanation: "Зелёный — идём, красный — стоим!",
    flowchartOptions: [
      { value: "a", condition: "Зелёный свет?", yesAction: "Стоять", noAction: "Идти" },
      { value: "b", condition: "Зелёный свет?", yesAction: "Идти", noAction: "Стоять" },
      { value: "c", condition: "Красный свет?", yesAction: "Идти", noAction: "Стоять" },
    ]
  },
  {
    id: 5,
    question: "Что означает ромб в блок-схеме?",
    type: "choice",
    options: [
      { value: "condition", label: "Условие (вопрос)" },
      { value: "action", label: "Действие" },
      { value: "start", label: "Начало алгоритма" },
    ],
    correctAnswer: "condition",
    explanation: "Ромб — это условие или вопрос, от которого зависит дальнейший путь!"
  },
]

export function Level2Conditional({ onComplete, isCompleted }: Level2Props) {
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
          <div className="bg-secondary p-2 rounded-xl">
            <GitBranch className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
            Уровень 2: Условный оператор
          </h2>
          {isCompleted && (
            <CheckCircle2 className="w-6 h-6 text-accent" />
          )}
        </div>
        <p className="text-muted-foreground">
          Научись принимать решения в алгоритмах!
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 h-14 bg-muted">
          <TabsTrigger value="theory" className="flex items-center gap-2 text-base data-[state=active]:bg-secondary data-[state=active]:text-white">
            <BookOpen className="w-4 h-4" />
            Теория
          </TabsTrigger>
          <TabsTrigger value="tasks" className="flex items-center gap-2 text-base data-[state=active]:bg-secondary data-[state=active]:text-white">
            <Gamepad2 className="w-4 h-4" />
            Задания ({completedTasks.size}/{tasks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="theory">
          <Card className="border-2 border-secondary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl">
                <GitBranch className="w-8 h-8 text-secondary" />
                Что такое условие?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-secondary/10 p-6 rounded-2xl">
                <p className="text-lg leading-relaxed">
                  <strong>Условный оператор</strong> — это развилка в алгоритме.
                  Если условие верное — идём налево, если нет — направо.
                </p>
              </div>
              
              <div className="bg-chart-1/10 p-6 rounded-2xl">
                <h4 className="font-bold mb-4 text-lg">Пример из жизни:</h4>
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow">
                    <span className="text-2xl">{"☀️"}</span>
                    <span>или</span>
                    <span className="text-2xl">{"🌧️"}</span>
                    <span>?</span>
                  </div>
                  <div className="flex justify-center gap-8">
                    <div className="text-center">
                      <div className="text-3xl mb-2">{"☀️"}</div>
                      <p className="text-sm">{"Солнце → Оденем кепку"}</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl mb-2">{"🌧️"}</div>
                      <p className="text-sm">{"Дождь → Возьмём зонт"}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="border-2 border-secondary/30">
                <CardHeader>
                  <CardTitle className="text-lg">Блок-схема: Собираемся на прогулку</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center gap-2 py-4">
                    <div className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-bold shadow-lg">
                      Начало
                    </div>
                    <ArrowDown className="w-6 h-6 text-secondary" />
                    
                    <div className="relative">
                      <div className="bg-secondary text-white w-48 h-24 flex items-center justify-center font-medium shadow-lg text-center"
                        style={{
                          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)"
                        }}
                      >
                        <span className="text-sm px-4">Идёт дождь?</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-8 mt-2">
                      <div className="flex flex-col items-center gap-2">
                        <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold">Да</span>
                        <ArrowDown className="w-6 h-6 text-secondary" />
                        <div className="bg-chart-1 text-white px-6 py-3 rounded-xl font-medium shadow-lg text-center">
                          {"Взять зонт 🌂"}
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center gap-2">
                        <span className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-bold">Нет</span>
                        <ArrowDown className="w-6 h-6 text-secondary" />
                        <div className="bg-chart-1 text-white px-6 py-3 rounded-xl font-medium shadow-lg text-center">
                          {"Одеть кепку 🧢"}
                        </div>
                      </div>
                    </div>
                    
                    <ArrowDown className="w-6 h-6 text-secondary mt-2" />
                    
                    <div className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-bold shadow-lg">
                      Конец
                    </div>
                  </div>
                  
                  <div className="mt-6 bg-muted p-4 rounded-xl">
                    <p className="text-sm text-muted-foreground text-center">
                      <strong>Ромб</strong> — это условие (вопрос). Из него выходят два пути: «Да» и «Нет».
                    </p>
                  </div>
                </CardContent>
              </Card>
              
              <Button 
                onClick={() => setActiveTab("tasks")} 
                className="w-full h-12 text-lg bg-secondary hover:bg-secondary/90 text-white"
              >
                Перейти к заданиям
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks">
          <Card className="border-2 border-secondary/30">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Gamepad2 className="w-6 h-6 text-secondary" />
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
                  <Trophy className="w-20 h-20 text-secondary mx-auto" />
                  <h3 className="text-2xl font-bold text-foreground">Поздравляем!</h3>
                  <p className="text-lg text-muted-foreground">
                    Ты прошёл все задания уровня 2!
                  </p>
                  <p className="text-muted-foreground">
                    Теперь ты знаешь, как работают условия в алгоритмах!
                  </p>
                </div>
              ) : (
                <>
                  {task.scenario && (
                    <div className="bg-secondary/10 p-6 rounded-2xl text-center">
                      <div className="text-4xl mb-2">{task.scenario.icon}</div>
                      <p className="text-xl font-bold">{task.scenario.condition}</p>
                    </div>
                  )}

                  <div className="bg-secondary/10 p-6 rounded-2xl">
                    <p className="text-lg font-medium">{task.question}</p>
                  </div>

                  {(task.type === "scenario" || task.type === "choice") && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {task.options.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSelectedAnswer(option.value)
                            setShowResult(false)
                          }}
                          className={cn(
                            "p-6 rounded-2xl border-2 transition-all hover:scale-105",
                            selectedAnswer === option.value 
                              ? "border-secondary bg-secondary/20 ring-2 ring-secondary" 
                              : "border-border hover:border-secondary/50"
                          )}
                        >
                          {option.icon && <div className="text-4xl mb-2">{option.icon}</div>}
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
                              ? "border-secondary bg-secondary/10 ring-2 ring-secondary" 
                              : "border-border hover:border-secondary/50"
                          )}
                        >
                          <div className="text-center mb-2 font-bold text-lg text-secondary">
                            {flowchart.value.toUpperCase()}
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-bold">
                              Начало
                            </div>
                            <ArrowDown className="w-3 h-3 text-secondary" />
                            <div className="bg-secondary text-white w-24 h-12 flex items-center justify-center text-xs font-medium shadow text-center"
                              style={{
                                clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)"
                              }}
                            >
                              {flowchart.condition}
                            </div>
                            <div className="flex items-start gap-2 mt-1">
                              <div className="flex flex-col items-center gap-1">
                                <span className="bg-accent text-accent-foreground px-1 py-0.5 rounded text-[10px] font-bold">Да</span>
                                <div className="bg-chart-1 text-white px-2 py-1 rounded text-[10px] font-medium text-center">
                                  {flowchart.yesAction}
                                </div>
                              </div>
                              <div className="flex flex-col items-center gap-1">
                                <span className="bg-destructive text-destructive-foreground px-1 py-0.5 rounded text-[10px] font-bold">Нет</span>
                                <div className="bg-chart-1 text-white px-2 py-1 rounded text-[10px] font-medium text-center">
                                  {flowchart.noAction}
                                </div>
                              </div>
                            </div>
                            <ArrowDown className="w-3 h-3 text-secondary mt-1" />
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
                        className="flex-1 h-12 text-lg bg-secondary hover:bg-secondary/90 text-white"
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
