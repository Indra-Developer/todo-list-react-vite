const filters = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

function TodoFilters({ activeFilter, onChangeFilter }) {
  return (
    <div className="filter-row">
      {filters.map((filter) => (
        <button
          key={filter.value}
          className={activeFilter === filter.value ? 'active-filter' : ''}
          onClick={() => onChangeFilter(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilters;
