import React from 'react';
import { ContributionDay } from './types';

interface DayProps {
  day: ContributionDay;
  onMouseEnter: (event: React.MouseEvent, day: ContributionDay) => void;
  onMouseLeave: () => void;
}

const Day: React.FC<DayProps> = ({ day, onMouseEnter, onMouseLeave }) => {
  if (!day) return null;

  // GitHub-like color palette
  const colors = {
    0: '#ebedf0', // No contributions
    1: '#9be9a8', // Level 1
    2: '#40c463', // Level 2
    3: '#30a14e', // Level 3
    4: '#216e39'  // Level 4
  };

  return (
    <div
      className="contribution-day"
      onMouseEnter={(e) => onMouseEnter(e, day)}
      onMouseLeave={onMouseLeave}
      style={{
        width: '10px',
        height: '10px',
        backgroundColor: colors[day.level],
        margin: '2px',
        borderRadius: '2px',
        transition: 'background-color 0.2s ease',
      }}
      data-date={day.date.toISOString()}
      data-count={day.count}
      aria-label={`${day.count} contributions on ${day.date.toDateString()}`}
    />
  );
};

export default Day;