import React from 'react';

interface YearSelectorProps {
  currentYear: number;
  onYearChange: (year: number) => void;
}

const YearSelector: React.FC<YearSelectorProps> = ({ currentYear, onYearChange }) => {
  // Get range of years for the selector (current year and 2 years before)
  const years = [currentYear - 2, currentYear - 1, currentYear];
  
  return (
    <div className="year-selector" style={{ marginBottom: '16px' }}>
      {years.map(year => (
        <button
          key={year}
          onClick={() => onYearChange(year)}
          style={{
            padding: '6px 12px',
            margin: '0 6px 0 0',
            fontSize: '14px',
            borderRadius: '6px',
            border: 'none',
            background: currentYear === year ? '#0969da' : '#f6f8fa',
            color: currentYear === year ? 'white' : '#24292f',
            fontWeight: currentYear === year ? 'bold' : 'normal',
            cursor: 'pointer',
          }}
        >
          {year}
        </button>
      ))}
    </div>
  );
};

export default YearSelector;