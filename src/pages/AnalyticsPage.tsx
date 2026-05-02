import { BarChart2 } from 'lucide-react'
import { useLawStore } from '@/store/lawStore'
import { useEffect } from 'react'
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/utils/labels'
import type { LawCategory } from '@/types/law'

export function AnalyticsPage() {
  const { laws, fetchLaws } = useLawStore()

  useEffect(() => { fetchLaws() }, [fetchLaws])

  const byCategory = (Object.keys(CATEGORY_LABELS) as LawCategory[]).map(cat => ({
    cat,
    count: laws.filter(l => l.category === cat).length,
    label: CATEGORY_LABELS[cat],
  })).filter(x => x.count > 0)

  const byStatus = [
    { status: 'active', label: 'Чинні', count: laws.filter(l => l.status === 'active').length },
    { status: 'amended', label: 'Зі змінами', count: laws.filter(l => l.status === 'amended').length },
    { status: 'repealed', label: 'Скасовані', count: laws.filter(l => l.status === 'repealed').length },
  ]

  const max = Math.max(...byCategory.map(x => x.count), 1)

  return (
    <div className="px-8 py-6">
      <div className="flex items-center gap-3 mb-6">
        <BarChart2 size={20} className="text-gold-500" />
        <h1 className="font-display text-ink-900 text-2xl font-bold">Аналітика</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* By category */}
        <div className="bg-white rounded-xl border border-ink-200 p-6">
          <h2 className="font-semibold text-ink-700 mb-4 text-sm uppercase tracking-wide">За галуззю</h2>
          <div className="space-y-3">
            {byCategory.map(({ cat, count, label }) => (
              <div key={cat}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${CATEGORY_COLORS[cat as LawCategory]}`}>{label}</span>
                  <span className="text-ink-500 font-mono text-xs">{count}</span>
                </div>
                <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-400 rounded-full transition-all"
                    style={{ width: `${(count / max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* By status */}
        <div className="bg-white rounded-xl border border-ink-200 p-6">
          <h2 className="font-semibold text-ink-700 mb-4 text-sm uppercase tracking-wide">За статусом</h2>
          <div className="space-y-4">
            {byStatus.map(({ status, label, count }) => (
              <div key={status} className="flex items-center justify-between">
                <span className="text-sm text-ink-700">{label}</span>
                <span className="font-display text-2xl font-bold text-ink-900">{count}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-ink-100 flex items-center justify-between">
            <span className="text-sm text-ink-500">Всього</span>
            <span className="font-display text-3xl font-bold text-gold-500">{laws.length}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
