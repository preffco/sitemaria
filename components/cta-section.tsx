"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Static form - no API call
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="bg-neutral-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
              Начните внедрение ИИ с бесплатного аудита
            </h2>
            <p className="text-neutral-400 text-lg leading-relaxed mb-8">
              Заполните форму, и мы свяжемся с вами для 30-минутной консультации. Мы проанализируем ваши задачи и
              предложим конкретный план: начать с мастер-класса для команды или сразу внедрять AI-ассистента. Это
              бесплатно и ни к чему не обязывает.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center">
                  <span className="text-amber-400 font-semibold">30</span>
                </div>
                <span className="text-neutral-300">минут консультации</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center">
                  <span className="text-amber-400 font-semibold">₽0</span>
                </div>
                <span className="text-neutral-300">бесплатно</span>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 rounded-3xl p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-neutral-400 text-sm mb-2">
                  Ваше имя
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-2xl px-5 py-4 text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="Иван Иванов"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-neutral-400 text-sm mb-2">
                  Ваш номер телефона
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-2xl px-5 py-4 text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="+7 (999) 123-45-67"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-neutral-400 text-sm mb-2">
                  Ваш email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-2xl px-5 py-4 text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="ivan@company.ru"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-500 text-neutral-950 rounded-full py-6 text-lg font-semibold"
              >
                Получить бесплатный аудит
              </Button>

              <p className="text-neutral-500 text-xs text-center">
                Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
