import { ExternalLink, Calendar, Tag } from 'lucide-react'
import type { Law } from '@/types/law'
import {
  CATEGORY_LABELS, STATUS_LABELS, STATUS_COLORS, CATEGORY_COLORS, formatDate
} from '@/utils/labels'

interface LawCardProps {
  law: Law
  onClick?: () => void
  selected?: boolean
}

export function LawCard({ law, onClick, selected }: LawCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        group relative bg-white rounded-xl border transition-all cursor-pointer
        hover:shadow-md hover:border-gold-400
        ${selected ? 'border-gold-500 shadow-md ring-1 ring-gold-400' : 'border-ink-200'}
      `}
    >
      <div className="p-5">
        {/* Badges row */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[law.status]}`}>
            {STATUS_LABELS[law.status]}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[law.category]}`}>
            {CATEGORY_LABELS[law.category]}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-ink-900 text-base font-semibold leading-snug mb-2 group-hover:text-gold-600 transition-colors">
          {law.titleUk || law.title}
        </h3>

        {/* Summary */}
        {law.summary && (
          <p className="text-ink-500 text-sm leading-relaxed line-clamp-2 mb-4">
            {law.summary}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-ink-400">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} />
            {formatDate(law.date)}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Tag size={12} />
              № {law.number}
            </div>
            <a
              href={law.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="hover:text-azure-500 transition-colors"
            >
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
