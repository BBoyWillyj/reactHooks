import React from 'react';

function Filter({ filters, onFilterChange }) {
  return (
    <section className="filter-panel">
      <div className="filter-group">
        <label htmlFor="filter-title">Filter by title</label>
        <input
          id="filter-title"
          type="text"
          placeholder="Search title..."
          value={filters.title}
          onChange={(event) => onFilterChange({ ...filters, title: event.target.value })}
        />
      </div>
      <div className="filter-group">
        <label htmlFor="filter-rating">Minimum rating</label>
        <select
          id="filter-rating"
          value={filters.rating}
          onChange={(event) => onFilterChange({ ...filters, rating: Number(event.target.value) })}
        >
          <option value={0}>All ratings</option>
          <option value={1}>1+</option>
          <option value={2}>2+</option>
          <option value={3}>3+</option>
          <option value={4}>4+</option>
          <option value={5}>5</option>
        </select>
      </div>
    </section>
  );
}

export default Filter;
