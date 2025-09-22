import React from 'react';
import './DataTableView.css';

function DataTableView({ tableData }) {
  if (!tableData) return null;

  const handleExport = () => {
    alert("CSV export functionality would be implemented here.");
  };

  return (
    <div className="table-container">
      <button onClick={handleExport} className="export-btn">
        Download as CSV
      </button>
      <table>
        <thead>
          <tr>
            {tableData.headers.map(header => <th key={header}>{header}</th>)}
          </tr>
        </thead>
        <tbody>
          {tableData.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTableView;