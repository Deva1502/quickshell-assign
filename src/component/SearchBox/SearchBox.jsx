import React from 'react';
// import './SearchBox.css';

const SearchBox = ({ onSearchChange }) => {
  return (
    <div className="search-box">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search Customers"
        onChange={onSearchChange}
      />
    </div>
  );
};

export default SearchBox;
