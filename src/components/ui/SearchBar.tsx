import { Search, X } from 'lucide-react'
import { useState } from 'react'
import type { LawCategory } from '@/types/law'
import { CATEGORY_LABELS } from '@/utils/labels'

interface SearchBarProps {
  value: string
  onChange: (q: string) => void
  onSearch: () => void
  category?: LawCategory
  onCategoryChange: (c: LawCategory | undefined) => void
}

export function SearchBar({ value, onChange, onSearch, category, onCategoryChange }: SearchBarProps) {
  const [focused, setFocused] = useState(false)

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onSearch()
  }

  return (
    <div className="space-y-3">
      {/* Input */}
      <div className={`flex items-center gap-3 bg-white border rounded-xl px-4 py-3 transition-all
        ${focused ? 'border-gold-500 ring-2 ring-gold-200 shadow-sm' : 'border-ink-200'}`}>
        <Search size={18} className="text-ink-400 shrink-0" />
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={handleKey}
          placeholder="Пошук за назвою або номером закону..."
          className="flex-1 outline-none text-sm text-ink-900 placeholder:text-ink-400 font-body"
        />
        {value && (
          <button onClick={() => { onChange(''); onSearch() }} className="text-ink-400 hover:text-ink-700">
            <X size={16} />
          </button>
        )}
        <button
          onClick={onSearch}
          className="bg-gold-500 hover:bg-gold-600 text-ink-950 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
        >
          Знайти
        </button>
      </div>

      {/* Category filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => onCategoryChange(undefined)}
          className={`text-xs px-3 py-1.5 rounded-full transition-colors font-medium border
            ${!category ? 'bg-ink-900 text-white border-ink-900' : 'bg-white text-ink-600 border-ink-200 hover:border-ink-400'}`}
        >
          Усі
        </button>
        {(Object.keys(CATEGORY_LABELS) as LawCategory[]).map(cat => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat === category ? undefined : cat)}
            className={`text-xs px-3 py-1.5 rounded-full transition-colors font-medium border
              ${category === cat ? 'bg-ink-900 text-white border-ink-900' : 'bg-white text-ink-600 border-ink-200 hover:border-ink-400'}`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>
    </div>
  )
}
