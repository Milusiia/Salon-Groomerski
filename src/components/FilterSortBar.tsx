interface SortOption {
    value: string
    label: string
}

interface FilterSortBarProps {
    searchValue: string
    searchLabel: string
    searchPlaceholder: string
    sortValue: string
    sortLabel: string
    sortOptions: SortOption[]
    onFilterChange: (value: string) => void
    onSortChange: (value: string) => void
}

function FilterSortBar({
    searchValue,
    searchLabel,
    searchPlaceholder,
    sortValue,
    sortLabel,
    sortOptions,
    onFilterChange,
    onSortChange
}: FilterSortBarProps) {
    return (
        <div>
            <label>
                {searchLabel}
                <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={searchValue}
                    onChange={(e) => onFilterChange(e.target.value)}
                />
            </label>

            <label>
                {sortLabel}
                <select
                    value={sortValue}
                    onChange={(e) => onSortChange(e.target.value)}
                >
                    {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    )
}

export default FilterSortBar