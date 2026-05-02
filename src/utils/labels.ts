import type { Law, LawCategory } from '@/types/law'

export const CATEGORY_LABELS: Record<LawCategory, string> = {
  constitutional: 'Конституційне',
  civil: 'Цивільне',
  criminal: 'Кримінальне',
  administrative: 'Адміністративне',
  tax: 'Податкове',
  labor: 'Трудове',
  environmental: 'Екологічне',
  other: 'Інше',
}

export const STATUS_LABELS: Record<Law['status'], string> = {
  active: 'Чинний',
  amended: 'Зі змінами',
  repealed: 'Скасований',
  draft: 'Проект',
}

export const STATUS_COLORS: Record<Law['status'], string> = {
  active: 'bg-emerald-100 text-emerald-800',
  amended: 'bg-amber-100 text-amber-800',
  repealed: 'bg-red-100 text-red-800',
  draft: 'bg-gray-100 text-gray-600',
}

export const CATEGORY_COLORS: Record<LawCategory, string> = {
  constitutional: 'bg-blue-100 text-blue-800',
  civil: 'bg-violet-100 text-violet-800',
  criminal: 'bg-red-100 text-red-800',
  administrative: 'bg-orange-100 text-orange-800',
  tax: 'bg-yellow-100 text-yellow-800',
  labor: 'bg-teal-100 text-teal-800',
  environmental: 'bg-green-100 text-green-800',
  other: 'bg-gray-100 text-gray-600',
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '—'
  try {
    return new Date(dateStr).toLocaleDateString('uk-UA', {
      year: 'numeric', month: 'long', day: 'numeric'
    })
  } catch {
    return dateStr
  }
}
