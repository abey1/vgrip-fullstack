import { cn } from '../../../lib/utils'
import type { CrawlStatus } from '../../../enums/app.enum'

export interface CrawlLogEntry {
  id: string
  time: string
  status: CrawlStatus
  detail: string
}

interface CrawlLogLineProps {
  entry: CrawlLogEntry
}

const statusClass: Record<CrawlStatus, string> = {
  RUNNING: 'text-sky-300',
  SUCCESS: 'text-emerald-300',
  FAILED: 'text-red-400',
}

export function CrawlLogLine({ entry }: CrawlLogLineProps) {
  return (
    <div className="font-mono text-[13px] leading-6 text-white/90">
      <span className="text-white/50">[{entry.time}]</span>{' '}
      <span className={cn('inline-block w-20 font-semibold', statusClass[entry.status])}>
        {entry.status}
      </span>{' '}
      <span className="text-white/85">{entry.detail}</span>
    </div>
  )
}
