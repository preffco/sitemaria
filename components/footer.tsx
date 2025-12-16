export function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center">
                <span className="text-neutral-950 font-bold text-sm">AI</span>
              </div>
              <span className="text-white font-semibold text-lg">Ai for all</span>
            </div>
            <p className="text-neutral-500 max-w-sm">
              Агентство по внедрению ИИ в бизнес. Разработка AI-ассистентов и корпоративное обучение.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-neutral-500 hover:text-neutral-300 transition-colors">
                  Разработка ИИ-ассистентов
                </a>
              </li>
              <li>
                <a href="#education" className="text-neutral-500 hover:text-neutral-300 transition-colors">
                  Мастер-классы
                </a>
              </li>
              <li>
                <a href="#cases" className="text-neutral-500 hover:text-neutral-300 transition-colors">
                  Кейсы
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2">
              <li className="text-neutral-500">info@aiforall.ru</li>
              <li className="text-neutral-500">+7 (495) 123-45-67</li>
              <li className="text-neutral-500">Москва, Россия</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">© 2025 Ai for all. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="text-neutral-500 hover:text-neutral-300 transition-colors text-sm">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-neutral-500 hover:text-neutral-300 transition-colors text-sm">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
