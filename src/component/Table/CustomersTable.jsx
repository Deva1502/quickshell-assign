import React from 'react';
import { formatDate } from '../../utils/formatDate';
// import './CustomersTable.css';

const CustomersTable = ({ customers, onSort, onScroll, scrollRef, hasMore }) => {
  return (
    <div className="table-wrapper">
      <div className="table-container" ref={scrollRef} onScroll={onScroll}>
        <table>
          <thead>
            <tr>
              <th className="checkbox-cell"><div className="checkbox"></div></th>
              <th onClick={() => onSort('name')}>Customer</th>
              <th onClick={() => onSort('score')}>Score</th>
              <th onClick={() => onSort('email')}>Email</th>
              <th onClick={() => onSort('lastMessageAt')}>Last Message</th>
              <th onClick={() => onSort('addedBy')}>Added By</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="checkbox-cell"><div className="checkbox"></div></td>
                <td>
                  <div className="customer-cell">
                    <img src={c.avatar} alt={c.name} className="avatar" />
                    <div className="customer-info">
                      <span className="customer-name">{c.name}</span>
                      <span className="customer-id">{c.id}</span>
                    </div>
                  </div>
                </td>
                <td className="score-cell">{c.score}</td>
                <td>{c.email}</td>
                <td className="date-cell">{formatDate(c.lastMessageAt)}</td>
                <td className="added-by-cell">👤 {c.addedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {hasMore && <div className="loading">Loading more customers...</div>}
      </div>
    </div>
  );
};

export default CustomersTable;
