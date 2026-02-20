import React from 'react';
import { ContributionData } from '../ContributionGraph/types';

interface ActivitySummaryProps {
  data: ContributionData;
  year: number;
}

const ActivitySummary: React.FC<ActivitySummaryProps> = ({ data, year }) => {
  // Calculate total contributions for the year
  const totalContributions = Object.values(data)
    .filter(day => day.date.getFullYear() === year)
    .reduce((sum, day) => sum + day.count, 0);
  
  // Calculate longest streak
  const calculateLongestStreak = () => {
    let currentStreak = 0;
    let longestStreak = 0;
    
    // Sort dates chronologically
    const sortedDates = Object.values(data)
      .filter(day => day.date.getFullYear() === year)
      .sort((a, b) => a.date.getTime() - b.date.getTime());
    
    for (const day of sortedDates) {
      if (day.count > 0) {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 0;
      }
    }
    
    return longestStreak;
  };
  
  const longestStreak = calculateLongestStreak();
  
  return (
    <div className="activity-summary" style={{ marginTop: '16px', display: 'flex', justifyContent: 'center', gap: '24px' }}>
      <div className="summary-item" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#24292f' }}>{totalContributions}</div>
        <div style={{ fontSize: '12px', color: '#57606a' }}>Total contributions</div>
      </div>
      
      <div className="summary-item" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#24292f' }}>{longestStreak}</div>
        <div style={{ fontSize: '12px', color: '#57606a' }}>Longest streak</div>
      </div>
      
      <div className="summary-item" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#24292f' }}>
          {Object.values(data).filter(day => day.level === 4).length}
        </div>
        <div style={{ fontSize: '12px', color: '#57606a' }}>Most active days</div>
      </div>
    </div>
  );
};

export default ActivitySummary;