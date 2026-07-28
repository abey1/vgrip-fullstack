import { cn } from '../../../lib/utils'
import type { SearchStatus } from '../../../enums/app.enum'

export interface ExecutionItem {
  id: string
  keyword: string
  status: SearchStatus
  urlsReturned: number
}

interface ExecutionListItemProps {
  execution: ExecutionItem
  selected?: boolean
  onSelect?: (id: string) => void
}

export function ExecutionListItem({
  execution,
  selected = false,
  onSelect,
}: ExecutionListItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(execution.id)}
      className={cn(
        'flex w-full items-start gap-2.5 rounded-md px-2 py-2.5 text-left transition-colors',
        selected ? 'bg-teal-50' : 'hover:bg-gray-50',
      )}
    >
      <span
        className={cn(
          'mt-1 size-2.5 shrink-0 rounded-full',
          selected ? 'bg-teal-600' : 'border border-gray-400 bg-white',
        )}
        aria-hidden
      />
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-gray-900">
          {execution.keyword}
        </span>
        <span className="mt-0.5 block text-xs uppercase tracking-wide text-gray-500">
          {execution.status} · {execution.urlsReturned} urls
        </span>
      </span>
    </button>
  )
}
