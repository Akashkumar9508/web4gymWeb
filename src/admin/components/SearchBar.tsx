import { Search, X } from 'lucide-react'

export interface FilterConfig {
  id: string
  label: string
  value: string
  options: Array<{ label: string; value: string }>
  onChange: (value: string) => void
}

interface SearchBarProps {
  query: string
  onQueryChange: (value: string) => void
  placeholder?: string
  filters?: FilterConfig[]
  onReset?: () => void
  hasActiveFilters?: boolean
}

export function SearchBar({
  query,
  onQueryChange,
  placeholder = 'Search items...',
  filters = [],
  onReset,
  hasActiveFilters = false,
}: SearchBarProps) {
  return (
    <div className="admin-toolbar">
      <div className="admin-search-input">
        <Search size={16} aria-hidden="true" className="admin-search-icon" />
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
        />
        {query && (
          <button
            type="button"
            className="admin-search-clear"
            onClick={() => onQueryChange('')}
            aria-label="Clear search query"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {filters.length > 0 && (
        <div className="admin-filter-group">
          {filters.map((filter) => (
            <label key={filter.id} className="admin-select-wrap">
              <span className="sr-only">{filter.label}</span>
              <select
                aria-label={filter.label}
                value={filter.value}
                onChange={(event) => filter.onChange(event.target.value)}
              >
                {filter.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}

      {hasActiveFilters && onReset && (
        <button type="button" className="admin-btn admin-btn--ghost" onClick={onReset}>
          Reset filters
        </button>
      )}
    </div>
  )
}
