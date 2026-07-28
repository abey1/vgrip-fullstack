import { CrawlLogLine, type CrawlLogEntry } from './CrawlLogLine'

interface CrawlConsoleProps {
  logs: CrawlLogEntry[]
  successCount?: number
  failedCount?: number
}

export function CrawlConsole({
  logs,
  successCount = 0,
  failedCount = 0,
}: CrawlConsoleProps) {
  return (
    <section className="flex h-full min-h-0 flex-col rounded-xl border border-gray-800 bg-black">
      <header className="border-b border-white/10 px-4 py-3">
        <h3 className="text-sm font-semibold text-white">Crawl console</h3>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
        {logs.length === 0 ? (
          <p className="font-mono text-sm text-white/40">Waiting for crawl output...</p>
        ) : (
          <div className="space-y-0.5">
            {logs.map((entry) => (
              <CrawlLogLine key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>

      <footer className="border-t border-white/10 px-4 py-2.5">
        <p className="font-mono text-xs text-white/70">
          Summary:{' '}
          <span className="text-emerald-300">{successCount} success</span>
          {' · '}
          <span className="text-red-400">{failedCount} failed</span>
        </p>
      </footer>
    </section>
  )
}
