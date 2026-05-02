import { create } from 'zustand'
import type { Law, SearchFilters } from '@/types/law'
import { radaApi } from '@/services/radaApi'

interface LawStore {
  laws: Law[]
  selectedLaw: Law | null
  filters: SearchFilters
  loading: boolean
  error: string | null
  total: number

  fetchLaws: () => Promise<void>
  selectLaw: (law: Law | null) => void
  setFilters: (filters: Partial<SearchFilters>) => void
  searchLaws: () => Promise<void>
}

export const useLawStore = create<LawStore>((set, get) => ({
  laws: [],
  selectedLaw: null,
  filters: { query: '' },
  loading: false,
  error: null,
  total: 0,

  fetchLaws: async () => {
    set({ loading: true, error: null })
    try {
      const { laws, total } = await radaApi.fetchLaws()
      set({ laws, total, loading: false })
    } catch (e) {
      set({ error: String(e), loading: false })
    }
  },

  selectLaw: (law) => set({ selectedLaw: law }),

  setFilters: (filters) => {
    set(state => ({ filters: { ...state.filters, ...filters } }))
  },

  searchLaws: async () => {
    const { filters } = get()
    set({ loading: true, error: null })
    try {
      const laws = await radaApi.searchLaws(filters)
      set({ laws, loading: false })
    } catch (e) {
      set({ error: String(e), loading: false })
    }
  },
}))
