import { ExecutionListItem, type ExecutionItem } from './ExecutionListItem'

interface ExecutionListProps {
  executions: ExecutionItem[]
  selectedId?: string
  onSelect?: (id: string) => void
}

export function ExecutionList({
  executions,
  selectedId,
  onSelect,
}: ExecutionListProps) {
  return (
    <section className="flex h-full min-h-0 flex-col rounded-xl border border-gray-200 bg-white">
      <header className="border-b border-gray-100 px-4 py-3">
        <h3 className="text-sm font-semibold text-gray-900">Executions</h3>
      </header>

      <div className="min-h-0 flex-1 space-y-0.5 overflow-y-auto p-2">
        {executions.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm text-gray-500">
            No executions yet.
          </p>
        ) : (
          executions.map((execution) => (
            <ExecutionListItem
              key={execution.id}
              execution={execution}
              selected={execution.id === selectedId}
              onSelect={onSelect}
            />
          ))
        )}
      </div>
    </section>
  )
}
