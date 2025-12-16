"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center">
              <span className="text-neutral-950 font-bold text-sm">AI</span>
            </div>
            <span className="text-white font-semibold text-lg">Ai for all</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-neutral-300 hover:text-white transition-colors text-sm">
              Услуги
            </a>
            <a href="#cases" className="text-neutral-300 hover:text-white transition-colors text-sm">
              Кейсы
            </a>
            <a href="#education" className="text-neutral-300 hover:text-white transition-colors text-sm">
              Обучение
            </a>
            <a href="#contact" className="text-neutral-300 hover:text-white transition-colors text-sm">
              Контакты
            </a>
          </nav>

          <div className="hidden md:block">
            <Button className="bg-amber-400 hover:bg-amber-500 text-neutral-950 rounded-full px-6 font-medium">
              Получить аудит
            </Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a href="#services" className="text-neutral-300 hover:text-white transition-colors">
              Услуги
            </a>
            <a href="#cases" className="text-neutral-300 hover:text-white transition-colors">
              Кейсы
            </a>
            <a href="#education" className="text-neutral-300 hover:text-white transition-colors">
              Обучение
            </a>
            <a href="#contact" className="text-neutral-300 hover:text-white transition-colors">
              Контакты
            </a>
            <Button className="bg-amber-400 hover:bg-amber-500 text-neutral-950 rounded-full w-full font-medium">
              Получить аудит
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
