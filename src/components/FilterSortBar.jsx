import PropTypes from 'prop-types'

function FilterSortBar({
    searchValue,
    searchLabel,
    searchPlaceholder,
    sortValue,
    sortLabel,
    sortOptions,
    onFilterChange,
    onSortChange
}) {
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

FilterSortBar.propTypes = {
    searchValue: PropTypes.string.isRequired,
    searchLabel: PropTypes.string.isRequired,
    searchPlaceholder: PropTypes.string.isRequired,
    sortValue: PropTypes.string.isRequired,
    sortLabel: PropTypes.string.isRequired,
    sortOptions: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired
        })
    ).isRequired,
    onFilterChange: PropTypes.func.isRequired,
    onSortChange: PropTypes.func.isRequired
}

export default FilterSortBar