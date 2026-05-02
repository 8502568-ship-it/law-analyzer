export interface Law {
  id: string
  number: string
  title: string
  titleUk: string
  date: string
  status: 'active' | 'amended' | 'repealed' | 'draft'
  category: LawCategory
  url: string
  summary?: string
  articles?: Article[]
  references?: LawReference[]
  amendments?: Amendment[]
}

export type LawCategory =
  | 'constitutional' | 'civil' | 'criminal'
  | 'administrative' | 'tax' | 'labor'
  | 'environmental' | 'other'

export interface Article {
  id: string
  number: string
  title?: string
  content: string
}

export interface LawReference {
  lawId: string
  lawTitle: string
  articleNumber?: string
  type: 'amends' | 'references' | 'repeals' | 'supplements'
}

export interface Amendment {
  id: string
  date: string
  description: string
  lawNumber: string
}

export interface SearchFilters {
  query: string
  category?: LawCategory
  status?: Law['status']
  dateFrom?: string
  dateTo?: string
}
