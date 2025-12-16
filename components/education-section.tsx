import { ArrowRight, Users, Sparkles, Briefcase } from "lucide-react"

const programs = [
  {
    icon: Users,
    title: "Практикум для сотрудников (Базовый)",
    level: "Начальный уровень",
    duration: "1 день",
    description: "Основы работы с нейросетями для ежедневных задач. Подходит для всех сотрудников.",
    color: "bg-emerald-400",
  },
  {
    icon: Sparkles,
    title: "Практикум для профи (Продвинутый)",
    level: "Продвинутый уровень",
    duration: "2 дня",
    description: "Глубокое погружение в возможности ИИ. Промпт-инжиниринг, автоматизация процессов.",
    color: "bg-sky-400",
  },
  {
    icon: Briefcase,
    title: "Мастер-класс для руководителей",
    level: "Для топ-менеджмента",
    duration: "4 часа",
    description: "Стратегическое видение внедрения ИИ. ROI, риски, дорожная карта трансформации.",
    color: "bg-amber-400",
  },
]

export function EducationSection() {
  return (
    <section id="education" className="bg-neutral-100 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-950 mb-4">Программы обучения</h2>
          <p className="text-neutral-600 text-lg">Практические мастер-классы для команд любого уровня</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 flex flex-col hover:shadow-lg transition-shadow group">
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 ${program.color} rounded-2xl flex items-center justify-center`}>
                  <program.icon className="w-7 h-7 text-neutral-950" />
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                <span className="bg-neutral-100 text-neutral-600 text-xs px-3 py-1 rounded-full">{program.level}</span>
                <span className="bg-neutral-100 text-neutral-600 text-xs px-3 py-1 rounded-full">
                  {program.duration}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-neutral-950 mb-3">{program.title}</h3>
              <p className="text-neutral-600 leading-relaxed mb-6 flex-grow">{program.description}</p>

              <div className="flex items-center gap-2 text-neutral-950 font-medium group-hover:gap-4 transition-all">
                <span>Узнать больше</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
