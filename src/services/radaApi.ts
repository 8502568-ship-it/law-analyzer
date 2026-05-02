import type { Law, SearchFilters } from '@/types/law'

export const MOCK_LAWS: Law[] = [
  {
    id: '254k-96-vr',
    number: '254к/96-вр',
    title: 'Конституція України',
    titleUk: 'Конституція України',
    date: '1996-06-28',
    status: 'active',
    category: 'constitutional',
    url: 'https://zakon.rada.gov.ua/laws/show/254%D0%BA/96-%D0%B2%D1%80',
    summary: 'Основний Закон України, що закріплює державний устрій, права і свободи людини та громадянина.',
  },
  {
    id: '435-15',
    number: '435-IV',
    title: 'Цивільний кодекс України',
    titleUk: 'Цивільний кодекс України',
    date: '2003-01-16',
    status: 'active',
    category: 'civil',
    url: 'https://zakon.rada.gov.ua/laws/show/435-15',
    summary: 'Регулює особисті немайнові та майнові відносини між фізичними та юридичними особами.',
  },
  {
    id: '2341-14',
    number: '2341-III',
    title: 'Кримінальний кодекс України',
    titleUk: 'Кримінальний кодекс України',
    date: '2001-04-05',
    status: 'active',
    category: 'criminal',
    url: 'https://zakon.rada.gov.ua/laws/show/2341-14',
    summary: 'Визначає злочинність діянь та встановлює відповідні покарання.',
  },
  {
    id: '322-08',
    number: '322-VIII',
    title: 'Кодекс законів про працю України',
    titleUk: 'Кодекс законів про працю України',
    date: '1971-12-10',
    status: 'amended',
    category: 'labor',
    url: 'https://zakon.rada.gov.ua/laws/show/322-08',
    summary: 'Регулює трудові відносини між працівниками та роботодавцями.',
  },
  {
    id: '2755-17',
    number: '2755-VI',
    title: 'Податковий кодекс України',
    titleUk: 'Податковий кодекс України',
    date: '2010-12-02',
    status: 'active',
    category: 'tax',
    url: 'https://zakon.rada.gov.ua/laws/show/2755-17',
    summary: 'Встановлює правила нарахування і сплати податків та зборів в Україні.',
  },
  {
    id: '1556-18',
    number: '1556-VII',
    title: 'Закон України «Про вищу освіту»',
    titleUk: 'Закон України «Про вищу освіту»',
    date: '2014-07-01',
    status: 'active',
    category: 'other',
    url: 'https://zakon.rada.gov.ua/laws/show/1556-18',
    summary: 'Регулює відносини у сфері вищої освіти.',
  },
  {
    id: '2768-14',
    number: '2768-III',
    title: 'Земельний кодекс України',
    titleUk: 'Земельний кодекс України',
    date: '2001-10-25',
    status: 'amended',
    category: 'civil',
    url: 'https://zakon.rada.gov.ua/laws/show/2768-14',
    summary: 'Регулює земельні відносини в Україні.',
  },
  {
    id: '3038-17',
    number: '3038-VI',
    title: 'Закон України «Про регулювання містобудівної діяльності»',
    titleUk: 'Закон України «Про регулювання містобудівної діяльності»',
    date: '2011-02-17',
    status: 'active',
    category: 'administrative',
    url: 'https://zakon.rada.gov.ua/laws/show/3038-17',
    summary: 'Встановлює правові та організаційні основи містобудівної діяльності.',
  },
]

export const radaApi = {
  async fetchLaws(_page = 1, _limit = 20): Promise<{ laws: Law[]; total: number }> {
    // TODO: Replace with real API call when backend proxy is set up
    // const res = await fetch('/api/rada/ogd/zak/skl9/Bills9Gol.json')
    return { laws: MOCK_LAWS, total: MOCK_LAWS.length }
  },

  async getLawById(id: string): Promise<Law | null> {
    return MOCK_LAWS.find(l => l.id === id) ?? null
  },

  async searchLaws(filters: SearchFilters): Promise<Law[]> {
    const { laws } = await this.fetchLaws()
    return laws.filter(law => {
      const q = filters.query.toLowerCase()
      if (q && !law.title.toLowerCase().includes(q) && !law.number.toLowerCase().includes(q)) return false
      if (filters.category && law.category !== filters.category) return false
      if (filters.status && law.status !== filters.status) return false
      return true
    })
  }
}
