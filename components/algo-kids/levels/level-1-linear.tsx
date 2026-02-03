"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Gamepad2, CheckCircle2, XCircle, Sandwich, ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

interface Level1Props {
  onComplete: () => void
  isCompleted: boolean
}

interface Task {
  id: number
  question: string
  type: "radio" | "flowchart"
  options: { value: string; label: string; icon?: string }[]
  correctAnswer: string
  explanation: string
  flowchartOptions?: { value: string; steps: string[] }[]
}

const tasks: Task[] = [
  {
    id: 1,
    question: "Что идёт после «Намылить руки» в алгоритме мытья рук?",
    type: "radio",
    options: [
      { value: "dry", label: "Вытереть полотенцем" },
      { value: "wash", label: "Смыть водой" },
      { value: "hat", label: "Одеть шапку" },
    ],
    correctAnswer: "wash",
    explanation: "После намыливания руки нужно смыть водой!"
  },
  {
    id: 2,
    question: "Выбери правильную блок-схему для приготовления чая:",
    type: "flowchart",
    options: [],
    correctAnswer: "a",
    explanation: "Сначала кипятим воду, потом кладём чай, потом заливаем!",
    flowchartOptions: [
      { value: "a", steps: ["Вскипятить воду", "Положить чай", "Залить водой"] },
      { value: "b", steps: ["Положить чай", "Вскипятить воду", "Залить водой"] },
      { value: "c", steps: ["Залить водой", "Положить чай", "Вскипятить воду"] },
    ]
  },
  {
    id: 3,
    question: "Какой шаг пропущен? Взять хлеб → ??? → Положить сыр → Накрыть хлебом",
    type: "radio",
    options: [
      { value: "butter", label: "Намазать масло", icon: "🧈" },
      { value: "wash", label: "Помыть руки", icon: "🧼" },
      { value: "eat", label: "Съесть бутерброд", icon: "🍽️" },
    ],
    correctAnswer: "butter",
    explanation: "Перед сыром на хлеб обычно мажут масло!"
  },
  {
    id: 4,
    question: "Выбери правильную блок-схему для чистки зубов:",
    type: "flowchart",
    options: [],
    correctAnswer: "b",
    explanation: "Сначала берём щётку, потом пасту, потом чистим!",
    flowchartOptions: [
      { value: "a", steps: ["Выдавить пасту", "Взять щётку", "Почистить зубы"] },
      { value: "b", steps: ["Взять щётку", "Выдавить пасту", "Почистить зубы"] },
      { value: "c", steps: ["Почистить зубы", "Взять щётку", "Выдавить пасту"] },
    ]
  },
  {
    id: 5,
    question: "Что такое линейный алгоритм?",
    type: "radio",
    options: [
      { value: "steps", label: "Шаги идут по порядку, один за другим" },
      { value: "choice", label: "Можно выбирать разные пути" },
      { value: "repeat", label: "Действия повторяются много раз" },
    ],
    correctAnswer: "steps",
    explanation: "Линейный алгоритм — это когда все шаги идут по порядку, без выбора и повторений!"
  },
]

export function Level1Linear({ onComplete, isCompleted }: Level1Props) {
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
          <div className="bg-chart-1 p-2 rounded-xl">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
            Уровень 1: Линейный алгоритм
          </h2>
          {isCompleted && (
            <CheckCircle2 className="w-6 h-6 text-accent" />
          )}
        </div>
        <p className="text-muted-foreground">
          Узнай, что такое алгоритм и как он работает!
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 h-14 bg-muted">
          <TabsTrigger value="theory" className="flex items-center gap-2 text-base data-[state=active]:bg-chart-1 data-[state=active]:text-white">
            <BookOpen className="w-4 h-4" />
            Теория
          </TabsTrigger>
          <TabsTrigger value="tasks" className="flex items-center gap-2 text-base data-[state=active]:bg-chart-1 data-[state=active]:text-white">
            <Gamepad2 className="w-4 h-4" />
            Задания ({completedTasks.size}/{tasks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="theory">
          <Card className="border-2 border-chart-1/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl">
                <Sandwich className="w-8 h-8 text-secondary" />
                Что такое алгоритм?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-chart-1/10 p-6 rounded-2xl">
                <p className="text-lg leading-relaxed">
                  <strong>Алгоритм</strong> — это порядок действий. Как рецепт бутерброда!
                  Мы делаем шаги один за другим, и получаем результат.
                </p>
              </div>
              
              <div className="bg-secondary/10 p-6 rounded-2xl">
                <h4 className="font-bold mb-4 text-lg">Пример: Делаем бутерброд</h4>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  {[
                    { label: "Хлеб", icon: "🍞" },
                    { label: "Масло", icon: "🧈" },
                    { label: "Сыр", icon: "🧀" },
                    { label: "Готово!", icon: "✅" },
                  ].map((step, index) => (
                    <div key={step.label} className="flex items-center gap-2">
                      <div className="bg-card p-4 rounded-xl shadow-md text-center min-w-[80px]">
                        <div className="text-3xl mb-1">{step.icon}</div>
                        <div className="text-sm font-medium">{step.label}</div>
                      </div>
                      {index < 3 && (
                        <ArrowRight className="w-6 h-6 text-chart-1" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <Card className="border-2 border-accent/30">
                <CardHeader>
                  <CardTitle className="text-lg">Блок-схема: Чистим зубы</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center gap-2 py-4">
                    <div className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-bold shadow-lg">
                      Начало
                    </div>
                    <ArrowDown className="w-6 h-6 text-chart-1" />
                    <div className="bg-chart-1 text-white px-6 py-3 rounded-xl font-medium shadow-lg min-w-[200px] text-center">
                      Взять щётку
                    </div>
                    <ArrowDown className="w-6 h-6 text-chart-1" />
                    <div className="bg-chart-1 text-white px-6 py-3 rounded-xl font-medium shadow-lg min-w-[200px] text-center">
                      Выдавить пасту
                    </div>
                    <ArrowDown className="w-6 h-6 text-chart-1" />
                    <div className="bg-chart-1 text-white px-6 py-3 rounded-xl font-medium shadow-lg min-w-[200px] text-center">
                      Почистить зубы
                    </div>
                    <ArrowDown className="w-6 h-6 text-chart-1" />
                    <div className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-bold shadow-lg">
                      Конец
                    </div>
                  </div>
                  
                  <div className="mt-6 bg-muted p-4 rounded-xl">
                    <p className="text-sm text-muted-foreground text-center">
                      <strong>Овалы</strong> — начало и конец. <strong>Прямоугольники</strong> — действия.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <p className="text-muted-foreground text-center">
                Линейный алгоритм — это когда все шаги идут по порядку, без выбора и повторений.
              </p>
              
              <Button 
                onClick={() => setActiveTab("tasks")} 
                className="w-full h-12 text-lg bg-chart-1 hover:bg-chart-1/90 text-white"
              >
                Перейти к заданиям
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks">
          <Card className="border-2 border-chart-1/30">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Gamepad2 className="w-6 h-6 text-chart-1" />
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
                    Ты прошёл все задания уровня 1!
                  </p>
                  <p className="text-muted-foreground">
                    Теперь ты знаешь, что такое линейный алгоритм!
                  </p>
                </div>
              ) : (
                <>
                  <div className="bg-chart-1/10 p-6 rounded-2xl">
                    <p className="text-lg font-medium">{task.question}</p>
                  </div>

                  {task.type === "radio" && (
                    <RadioGroup
                      value={selectedAnswer}
                      onValueChange={(value) => {
                        setSelectedAnswer(value)
                        setShowResult(false)
                      }}
                      className="space-y-3"
                    >
                      {task.options.map((option) => (
                        <div
                          key={option.value}
                          className={cn(
                            "flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer",
                            selectedAnswer === option.value ? "border-chart-1 bg-chart-1/10" : "border-border hover:border-chart-1/50"
                          )}
                        >
                          <RadioGroupItem value={option.value} id={option.value} />
                          <Label htmlFor={option.value} className="text-base cursor-pointer flex-1 flex items-center gap-2">
                            {option.icon && <span className="text-2xl">{option.icon}</span>}
                            {option.label}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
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
                              ? "border-chart-1 bg-chart-1/10 ring-2 ring-chart-1" 
                              : "border-border hover:border-chart-1/50"
                          )}
                        >
                          <div className="text-center mb-2 font-bold text-lg text-chart-1">
                            {flowchart.value.toUpperCase()}
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold">
                              Начало
                            </div>
                            <ArrowDown className="w-4 h-4 text-chart-1" />
                            {flowchart.steps.map((step, i) => (
                              <div key={i}>
                                <div className="bg-chart-1 text-white px-3 py-2 rounded-lg text-sm font-medium text-center">
                                  {step}
                                </div>
                                <div className="flex justify-center">
                                  <ArrowDown className="w-4 h-4 text-chart-1" />
                                </div>
                              </div>
                            ))}
                            <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold">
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
                        className="flex-1 h-12 text-lg bg-chart-1 hover:bg-chart-1/90 text-white"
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
