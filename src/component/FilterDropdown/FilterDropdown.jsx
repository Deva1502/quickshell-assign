import React from 'react';
// import './FilterDropdown.css';

const FilterDropdown = ({ showFilters, toggleFilters }) => {
  return (
    <div className="filter-dropdown">
      <button className="filter-btn" onClick={toggleFilters}>
        <span>⚙</span> Add Filters
      </button>

      {showFilters && (
        <div className="filter-menu">
          <div>Filter 1</div>
          <div>Filter 2</div>
          <div>Filter 3</div>
          <div>Filter 4</div>
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
