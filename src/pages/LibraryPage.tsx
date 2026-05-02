import { useEffect } from 'react'
import { BookOpen, Loader2 } from 'lucide-react'
import { useLawStore } from '@/store/lawStore'
import { LawCard } from '@/components/laws/LawCard'
import { SearchBar } from '@/components/ui/SearchBar'
import type { LawCategory } from '@/types/law'

export function LibraryPage() {
  const { laws, loading, error, filters, fetchLaws, setFilters, searchLaws, selectedLaw, selectLaw } = useLawStore()

  useEffect(() => { fetchLaws() }, [fetchLaws])

  const handleSearch = () => searchLaws()
  const handleQueryChange = (q: string) => setFilters({ query: q })
  const handleCategoryChange = (c: LawCategory | undefined) => {
    setFilters({ category: c })
    searchLaws()
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-ink-200 px-8 py-6">
        <div className="flex items-center gap-3 mb-1">
          <BookOpen size={20} className="text-gold-500" />
          <h1 className="font-display text-ink-900 text-2xl font-bold">Бібліотека законів</h1>
        </div>
        <p className="text-ink-500 text-sm mb-5">
          Законодавство України — Верховна Рада
        </p>
        <SearchBar
          value={filters.query}
          onChange={handleQueryChange}
          onSearch={handleSearch}
          category={filters.category}
          onCategoryChange={handleCategoryChange}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto px-8 py-6">
        {loading && (
          <div className="flex items-center justify-center py-20 gap-3 text-ink-400">
            <Loader2 size={20} className="animate-spin" />
            <span className="text-sm">Завантаження...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
            Помилка: {error}
          </div>
        )}

        {!loading && laws.length === 0 && (
          <div className="text-center py-20 text-ink-400">
            <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
            <p>Нічого не знайдено</p>
          </div>
        )}

        {!loading && laws.length > 0 && (
          <>
            <div className="text-xs text-ink-400 mb-4 font-mono">
              {laws.length} {laws.length === 1 ? 'документ' : 'документів'}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {laws.map(law => (
                <LawCard
                  key={law.id}
                  law={law}
                  selected={selectedLaw?.id === law.id}
                  onClick={() => selectLaw(selectedLaw?.id === law.id ? null : law)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Detail panel at bottom when selected */}
      {selectedLaw && (
        <div className="bg-white border-t border-ink-200 px-8 py-5 max-h-64 overflow-auto">
          <div className="flex items-start justify-between mb-2">
            <h2 className="font-display text-ink-900 text-lg font-bold">{selectedLaw.titleUk}</h2>
            <button onClick={() => selectLaw(null)} className="text-ink-400 hover:text-ink-700 text-xs">
              ✕ Закрити
            </button>
          </div>
          <p className="text-ink-600 text-sm leading-relaxed mb-3">{selectedLaw.summary}</p>
          <a
            href={selectedLaw.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-azure-600 hover:text-azure-700 text-sm font-medium underline"
          >
            Відкрити на zakon.rada.gov.ua →
          </a>
        </div>
      )}
    </div>
  )
}
