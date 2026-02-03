import { Bot, Sparkles } from "lucide-react"

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground py-4 px-6 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="bg-secondary p-2 rounded-xl">
          <Bot className="w-8 h-8 text-secondary-foreground" />
        </div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">AlgoKids</h1>
          <Sparkles className="w-6 h-6 text-secondary" />
        </div>
        <p className="hidden md:block ml-4 text-primary-foreground/80 text-sm">
          Учим алгоритмы играя!
        </p>
      </div>
    </header>
  )
}
