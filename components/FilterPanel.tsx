export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterGroup {
  id: string;
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

export default function FilterPanel({
  groups,
  onClear,
  activeCount,
}: {
  groups: FilterGroup[];
  onClear: () => void;
  activeCount: number;
}) {
  return (
    <div className="rounded-sm border border-paper-line bg-white p-4 shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-sm font-semibold text-navy">Filters</h3>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-accent hover:underline"
          >
            Clear filters ({activeCount})
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {groups.map((group) => (
          <label key={group.id} className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-muted">{group.label}</span>
            <select
              value={group.value}
              onChange={(e) => group.onChange(e.target.value)}
              className="rounded-sm border border-paper-line bg-white px-2.5 py-2 text-sm text-ink focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            >
              <option value="">All</option>
              {group.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </div>
  );
}
