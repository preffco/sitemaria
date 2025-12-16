"use client"

import { useState } from "react"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"

const cases = [
  {
    id: 1,
    title: "Экономия на ФОТ (Личный ассистент)",
    client: "Коммерческий директор Ольга К.",
    task: "В компании много времени тратилось на поиск специализированной информации в Интернете (в том числе, на иностранных языках).",
    solution:
      "Настроен AI-ассистент, интегрированный в Telegram. Время поиска информации сократилось в 2 раза. Ассистент сэкономил деньги организации на ФОТ в 2 раза.",
    quote:
      "Спасибо Марии Аникиной и ее команде за оперативную и качественную работу! Очень профессиональное сопровождение как на этапе тестирования, так и на этапе работы. Учтены все требования. Очень рекомендую такие боты всем, особенно вечно занятым руководителям",
  },
  {
    id: 2,
    title: "Обучение для производства (паркетная фабрика)",
    client: "Директор паркетной фабрики Андрей Д.",
    task: "Сотрудники паркетной фабрики работали в привычной парадигме: рутинные процессы, минимум использования современных AI-инструментов. Тема искусственного интеллекта казалась слишком сложной.",
    solution:
      "Проведен корпоративный практикум по ИИ. Команда фабрики получила системное понимание современных технологий. Сотрудники начали активно применять ИИ в работе, увидев ценность инструментов в реальных процессах. Каждый участник создал своего персонального ИИ-ассистента и значительно сократил затрачиваемое на работу время.",
    quote:
      "Обучение по искусственному интеллекту у Марии оставило исключительно положительные впечатления! Рекомендую курсы Марии всем, кто хочет освоить современные технологии и развиваться в сфере искусственного интеллекта! Готов лично ответить на все вопросы и дать положительные рекомендации!",
  },
  {
    id: 3,
    title: "Автоматизация маркетинга (онлайн-школа)",
    client: "Собственник онлайн-школы Ирина Б.",
    task: "В онлайн-школе множество бизнес-процессов (анализ конкурентов, контент, стратегии продаж), требующих автоматизации.",
    solution: 'Внедрен ИИ-ассистент "Нейромаркетолог", который решает эти задачи за считанные секунды.',
    quote:
      "Огромную благодарность выражаю Марии за созданного мне нейромаркетолога ❤️ Я - основатель онлайн-школы, где происходит множество бизнес процессов. Очень дорогого стоит, когда важные вещи делаются за считанные секунды. Кто долго думает - не думайте! Анализ конкурентов, контент и даже стратегии продаж, все это может решить нейромаркетолог. Огромное спасибо ❤",
  },
  {
    id: 4,
    title: "ИИ-копирайтер (Музей)",
    client: "Директор музея Владимир Ф.",
    task: "Посты в социальных сетях публиковались 1-2 раза в неделю, их подготовка занимала до часа, часто не хватало вдохновения.",
    solution:
      "Настроен кастомный AI-ассистент по созданию контента и написанию постов, учитывающего культурный и исторический контекст. Теперь посты выходят 3-4 раза в неделю, подготовка занимает 5 минут, тексты пишутся в музейной стилистике.",
    quote: "Выражаю огромную благодарность за этот проект!",
  },
  {
    id: 5,
    title: "Автоматизация рекламаций (бренд одежды)",
    client: "Бренд одежды Papa Jeans",
    task: "Создать систему для грамотной и вежливой обработки рекламаций и претензий клиентов 24/7.",
    solution:
      "Разработан и внедрен AI-ассистент по работе с обратной связью клиентов с проработанными сценариями диалогов.",
    quote:
      "Команда Марии Аникиной создала нам и внедрила ИИ-ассистента по рекламациям точно в срок, «под ключ», как договаривались. Сценарии диалогов проработаны грамотно, клиентские претензии разбираются вежливо и по существу, с возможностью вмешательства «живого» менеджера в любой момент диалога. В ходе работы над проектом команда оперативно реагировала на все вопросы, в конце провели небольшое обучение, разъяснили все технические вопросы и правила работы с промптингом. Внедрение ассистента прошло гладко и организованно. Рекомендуем к сотрудничеству - наши впечатления положительные",
  },
  {
    id: 6,
    title: "Консультация по ИИ (частная практика)",
    client: "Психолог Юлия Г.",
    task: "Консультация по внедрению ИИ в бизнес",
    solution: "",
    quote:
      "Три лайфхака и целый исписанный лист. Таким образом у нас прошла консультация с Марией Аникиной из Ai for all. Я хочу выразить свою благодарность за возможность соприкоснуться и понять, как же искусственный интеллект может быть полезен в моем бизнесе, в моей работе, в моей экспертности. И, конечно же, я искренне рекомендую всем тем, кто хочет оптимизировать свою работу, бежать на консультацию к Марии до ещё возможного повышения цен и убедиться в том, что этот человек с огромнейшим энтузиазмом делает то, что он любит. Я уже в этом убедилась, поэтому предлагаю убедиться и вам",
  },
]

export function CasesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % cases.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const currentCase = cases[currentIndex]

  return (
    <section id="cases" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-950 text-balance max-w-3xl">
            Наши кейсы: успешное внедрение ИИ в российских компаниях
          </h2>

          {/* Carousel controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors"
              aria-label="Предыдущий кейс"
            >
              <ChevronLeft className="w-5 h-5 text-neutral-700" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors"
              aria-label="Следующий кейс"
            >
              <ChevronRight className="w-5 h-5 text-neutral-700" />
            </button>
          </div>
        </div>

        {/* Main carousel card */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left: Case info */}
          <div className="bg-neutral-950 rounded-3xl p-8 lg:p-10 text-white">
            <div className="flex items-center justify-between mb-6">
              <span className="text-amber-400 font-semibold">Кейс {currentCase.id}</span>
              <span className="text-neutral-500">
                0{currentCase.id}/0{cases.length}
              </span>
            </div>

            <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-balance">{currentCase.title}</h3>
            <p className="text-amber-400 font-medium mb-8">{currentCase.client}</p>

            {currentCase.task && (
              <div className="mb-6">
                <span className="text-neutral-400 text-sm uppercase tracking-wide block mb-2">Задача (Точка А)</span>
                <p className="text-neutral-300 leading-relaxed">{currentCase.task}</p>
              </div>
            )}

            {currentCase.solution && (
              <div>
                <span className="text-neutral-400 text-sm uppercase tracking-wide block mb-2">Решение (Точка Б)</span>
                <p className="text-neutral-300 leading-relaxed">{currentCase.solution}</p>
              </div>
            )}
          </div>

          {/* Right: Quote */}
          <div className="bg-neutral-100 rounded-3xl p-8 lg:p-10 flex flex-col">
            <Quote className="w-12 h-12 text-amber-500 mb-6" />
            <blockquote className="text-lg lg:text-xl text-neutral-700 leading-relaxed flex-1">
              "{currentCase.quote}"
            </blockquote>
            <p className="text-neutral-500 mt-6 font-medium">{currentCase.client}</p>
          </div>
        </div>

        {/* Dots pagination */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {cases.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? "w-8 bg-amber-500" : "w-2 bg-neutral-300 hover:bg-neutral-400"
              }`}
              aria-label={`Перейти к кейсу ${index + 1}`}
            />
          ))}
        </div>

        {/* Mini cards preview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
          {cases.map((caseItem, index) => (
            <button
              key={caseItem.id}
              onClick={() => goToSlide(index)}
              className={`p-4 rounded-2xl text-left transition-all ${
                index === currentIndex
                  ? "bg-amber-500 text-white"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              <span
                className={`text-xs font-semibold block mb-2 ${
                  index === currentIndex ? "text-amber-100" : "text-neutral-400"
                }`}
              >
                0{caseItem.id}
              </span>
              <span className="text-sm font-medium line-clamp-2">{caseItem.title.split(" (")[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
