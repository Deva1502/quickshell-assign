import React, { useState, useEffect, useMemo, useRef } from 'react';
import { generateCustomers } from '../utils/generateCustomers.js';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll.js';
import Header from '../component/Header/Header.jsx';
import SearchBox from '../component/SearchBox/SearchBox.jsx';
import FilterDropdown from '../component/FilterDropdown/FilterDropdown.jsx';
import CustomersTable from '../component/Table/CustomersTable.jsx';

const CustomersListUI = () => {
  const [allCustomers] = useState(() => generateCustomers(1_000_000));
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [displayedRows, setDisplayedRows] = useState([]);
  const [loadedCount, setLoadedCount] = useState(30);
  const [showFilters, setShowFilters] = useState(false);

  const scrollContainerRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  // Filter & sort
  const filteredCustomers = useMemo(() => {
    let result = allCustomers;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        c =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.includes(q) ||
          c.id.includes(q)
      );
    }

    if (sortConfig.key) {
      result = [...result].sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [allCustomers, searchQuery, sortConfig]);

  useEffect(() => {
    setDisplayedRows(filteredCustomers.slice(0, loadedCount));
  }, [filteredCustomers, loadedCount]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => {
      setSearchQuery(value);
      setLoadedCount(30);
    }, 300);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
    setLoadedCount(30);
  };

  const loadMore = () => {
    setLoadedCount((prev) => Math.min(prev + 30, filteredCustomers.length));
  };

  const handleScroll = useInfiniteScroll(scrollContainerRef, loadMore, filteredCustomers.length);

  return (
    <div className="app-container">
      <Header totalCount={filteredCustomers.length} />
      <div className="controls">
        <SearchBox onSearchChange={handleSearchChange} />
        <FilterDropdown showFilters={showFilters} toggleFilters={() => setShowFilters(!showFilters)} />
      </div>
      <CustomersTable
        customers={displayedRows}
        onSort={handleSort}
        onScroll={handleScroll}
        scrollRef={scrollContainerRef}
        hasMore={displayedRows.length < filteredCustomers.length}
      />
    </div>
  );
};

export default CustomersListUI;
