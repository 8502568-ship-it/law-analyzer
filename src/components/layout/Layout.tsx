import { Link, useLocation } from 'react-router-dom'
import { Scale, Search, BookOpen, BarChart2, Settings, ChevronRight } from 'lucide-react'

const NAV = [
  { to: '/', icon: BookOpen, label: 'Бібліотека законів' },
  { to: '/search', icon: Search, label: 'Пошук' },
  { to: '/analytics', icon: BarChart2, label: 'Аналітика' },
  { to: '/settings', icon: Settings, label: 'Налаштування' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()

  return (
    <div className="flex h-screen bg-ink-50 font-body overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-ink-950 flex flex-col shrink-0">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-ink-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center">
              <Scale size={16} className="text-ink-950" />
            </div>
            <div>
              <div className="font-display text-white font-bold text-base leading-tight">Lex Analyse</div>
              <div className="text-ink-400 text-xs">Законодавство України</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({ to, icon: Icon, label }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group
                  ${active
                    ? 'bg-gold-500 text-ink-950 font-semibold'
                    : 'text-ink-300 hover:bg-ink-800 hover:text-white'
                  }`}
              >
                <Icon size={16} />
                <span className="flex-1">{label}</span>
                {active && <ChevronRight size={14} />}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-ink-800">
          <div className="text-ink-500 text-xs">
            Дані: zakon.rada.gov.ua
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
