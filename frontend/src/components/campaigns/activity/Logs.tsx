import { useMemo, useState } from 'react'
import { SearchStatus, CrawlStatus } from '../../../enums/app.enum'
import { ExecutionList } from './ExecutionList'
import type { ExecutionItem } from './ExecutionListItem'
import { CrawlConsole } from './CrawlConsole'
import type { CrawlLogEntry } from './CrawlLogLine'

const MOCK_EXECUTIONS: ExecutionItem[] = [
  {
    id: 'exec-1',
    keyword: 'ai engineer',
    status: SearchStatus.COMPLETED,
    urlsReturned: 18,
  },
  {
    id: 'exec-2',
    keyword: 'nlp specialist',
    status: SearchStatus.RUNNING,
    urlsReturned: 4,
  },
  {
    id: 'exec-3',
    keyword: 'cambridge uni',
    status: SearchStatus.FAILED,
    urlsReturned: 0,
  },
]

const MOCK_LOGS: Record<string, CrawlLogEntry[]> = {
  'exec-1': [
    { id: '1', time: '12:01:04', status: CrawlStatus.RUNNING, detail: 'url...' },
    { id: '2', time: '12:01:06', status: CrawlStatus.SUCCESS, detail: '842ms' },
    { id: '3', time: '12:01:08', status: CrawlStatus.FAILED, detail: 'timeout' },
    { id: '4', time: '12:01:11', status: CrawlStatus.SUCCESS, detail: '510ms' },
    { id: '5', time: '12:01:14', status: CrawlStatus.SUCCESS, detail: '623ms' },
  ],
  'exec-2': [
    { id: '1', time: '12:05:01', status: CrawlStatus.RUNNING, detail: 'fetching...' },
    { id: '2', time: '12:05:03', status: CrawlStatus.SUCCESS, detail: '401ms' },
    { id: '3', time: '12:05:07', status: CrawlStatus.RUNNING, detail: 'url...' },
  ],
  'exec-3': [
    { id: '1', time: '12:08:02', status: CrawlStatus.FAILED, detail: 'no results' },
  ],
}

interface LogsProps {
  campaignId?: string
}

export function Logs({ campaignId: _campaignId }: LogsProps) {
  const [selectedId, setSelectedId] = useState(MOCK_EXECUTIONS[0]?.id)

  const logs = useMemo(
    () => (selectedId ? (MOCK_LOGS[selectedId] ?? []) : []),
    [selectedId],
  )

  const successCount = logs.filter((log) => log.status === CrawlStatus.SUCCESS).length
  const failedCount = logs.filter((log) => log.status === CrawlStatus.FAILED).length

  return (
    <div className="grid h-72 gap-4 md:grid-cols-2">
      <ExecutionList
        executions={MOCK_EXECUTIONS}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <CrawlConsole
        logs={logs}
        successCount={successCount}
        failedCount={failedCount}
      />
    </div>
  )
}
