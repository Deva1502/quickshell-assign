import React from 'react';
// import './Header.css';

const Header = ({ totalCount }) => {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-icon">✓</div>
        <div className="logo-text">DoubleTick</div>
      </div>

      <div className="header-title">
        <h1>All Customers</h1>
        <span className="count-badge">{totalCount.toLocaleString()}</span>
      </div>
      
    </header>
  );
};

export default Header;
