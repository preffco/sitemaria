import { TrendingUp, Users, Megaphone, Search } from "lucide-react"

const useCases = [
  {
    icon: TrendingUp,
    title: "ИИ для отдела продаж",
    description: "Автоматизация первичных консультаций, квалификация лидов, подготовка коммерческих предложений",
    color: "bg-amber-400",
  },
  {
    icon: Users,
    title: "ИИ для HR и кадров",
    description: "Скрининг резюме, первичные интервью, ответы на вопросы сотрудников, онбординг",
    color: "bg-sky-400",
  },
  {
    icon: Megaphone,
    title: "ИИ для маркетинга",
    description: "Генерация контента, анализ конкурентов, персонализация рассылок, работа с отзывами",
    color: "bg-emerald-400",
  },
  {
    icon: Search,
    title: "ИИ-поисковик по базе знаний",
    description: "Мгновенный поиск по документам, регламентам, инструкциям и корпоративной wiki",
    color: "bg-rose-400",
  },
]

export function UseCasesSection() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-950 mb-4">
            Где ИИ приносит максимум пользы
          </h2>
          <p className="text-neutral-600 text-lg">Популярные сценарии внедрения нейросетей в бизнес</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <div key={index} className="bg-neutral-100 rounded-3xl p-6 hover:bg-neutral-200 transition-colors group">
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 ${useCase.color} rounded-2xl flex items-center justify-center`}>
                  <useCase.icon className="w-7 h-7 text-neutral-950" />
                </div>
                <span className="text-neutral-400 text-sm font-medium">0{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-950 mb-3">{useCase.title}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
