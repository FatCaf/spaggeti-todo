import type { Filter } from '../types/todo'

type Props = {
  current: Filter
  completedCount: number
  onFilter: (filter: Filter) => void
  onClearCompleted: () => void
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
]

export default function FilterControls({ current, completedCount, onFilter, onClearCompleted }: Props) {
  return (
    <div className="filter-controls">
      <div className="filter-controls__tabs" role="tablist" aria-label="Filter tasks">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            role="tab"
            aria-selected={current === value}
            className={`filter-controls__tab${current === value ? ' filter-controls__tab--active' : ''}`}
            onClick={() => onFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="filter-controls__clear" onClick={onClearCompleted}>
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  )
}
