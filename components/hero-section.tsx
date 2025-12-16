import { Button } from "@/components/ui/button"
import { Bot, MessageSquare, Users, Search } from "lucide-react"

export function HeroSection() {
  return (
    <section className="bg-neutral-950 min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-12rem)]">
          <div>
            <p className="text-amber-400 font-medium mb-4 text-lg">{"Агентство 'Ai for all'"}</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 text-balance">
              Внедрение ИИ в бизнес: AI-ассистенты и мастер-классы по нейросетям
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Разрабатываем ИИ-ассистентов для продаж, маркетинга и HR. Проводим корпоративные мастер-классы по
              нейросетям для руководителей и сотрудников
            </p>
            <Button className="bg-amber-400 hover:bg-amber-500 text-neutral-950 rounded-full px-8 py-6 text-lg font-semibold">
              Получить бесплатный аудит
            </Button>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-neutral-900 rounded-3xl p-6 border border-neutral-800">
                <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center mb-4">
                  <Bot className="w-6 h-6 text-neutral-950" />
                </div>
                <h3 className="text-white font-semibold mb-2">AI-ассистенты</h3>
                <p className="text-neutral-500 text-sm">Кастомные решения под ваш бизнес</p>
              </div>
              <div className="bg-neutral-900 rounded-3xl p-6 border border-neutral-800">
                <div className="w-12 h-12 bg-sky-400 rounded-2xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-neutral-950" />
                </div>
                <h3 className="text-white font-semibold mb-2">Мастер-классы</h3>
                <p className="text-neutral-500 text-sm">Обучение команды за 1 день</p>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-neutral-900 rounded-3xl p-6 border border-neutral-800">
                <div className="w-12 h-12 bg-emerald-400 rounded-2xl flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-neutral-950" />
                </div>
                <h3 className="text-white font-semibold mb-2">Интеграция CRM</h3>
                <p className="text-neutral-500 text-sm">Bitrix24, AMO CRM и другие</p>
              </div>
              <div className="bg-neutral-900 rounded-3xl p-6 border border-neutral-800">
                <div className="w-12 h-12 bg-rose-400 rounded-2xl flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-neutral-950" />
                </div>
                <h3 className="text-white font-semibold mb-2">База знаний</h3>
                <p className="text-neutral-500 text-sm">Умный поиск по документам</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
