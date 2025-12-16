import { Bot, GraduationCap, ArrowRight } from "lucide-react"

export function ServicesSection() {
  return (
    <section id="services" className="bg-neutral-100 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-950 mb-4">Наши услуги</h2>
          <p className="text-neutral-600 text-lg">Комплексные решения для внедрения ИИ в ваш бизнес</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 md:p-10 group hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-6">
              <div className="w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center">
                <Bot className="w-8 h-8 text-neutral-950" />
              </div>
              <span className="text-neutral-400 text-sm font-medium">01</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-neutral-950 mb-4">
              Внедрение и разработка ИИ-ассистентов
            </h3>
            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
              {
                "Создаем кастомных ИИ-ассистентов 'под ключ'. Интегрируем их в ваши CRM (Bitrix24, AMO) и бизнес-процессы. Решаем задачи: от 'нейропродавца' в чате до интеллектуального поиска по базе знаний."
              }
            </p>
            <div className="flex items-center gap-2 text-neutral-950 font-medium group-hover:gap-4 transition-all">
              <span>Подробнее</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-10 group hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-6">
              <div className="w-16 h-16 bg-sky-400 rounded-2xl flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-neutral-950" />
              </div>
              <span className="text-neutral-400 text-sm font-medium">02</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-neutral-950 mb-4">Корпоративные мастер-классы по ИИ</h3>
            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
              Проводим практические мастер-классы для ваших команд. Учим сотрудников эффективно применять ИИ (ChatGPT,
              Gemini, Claude, DeepSeek, Manus, Genspark, Skywork, Perplexity, YandexGPT, GigaChat и др.) для решения
              ежедневных задач. Повышаем эффективность команды за 1 день.
            </p>
            <div className="flex items-center gap-2 text-neutral-950 font-medium group-hover:gap-4 transition-all">
              <span>Подробнее</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
