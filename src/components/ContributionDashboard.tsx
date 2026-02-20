import React, { useState, useEffect } from 'react';
import ContributionGraph from './ContributionGraph';
import YearSelector from './ContributionControls/YearSelector';
import ActivitySummary from './ContributionControls/ActivitySummary';
import { generatePatternedContributionData } from './ContributionGraph/utils';
import { ContributionData } from './ContributionGraph/types';

const ContributionDashboard: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [contributionData, setContributionData] = useState<ContributionData>({});

  useEffect(() => {
    // Generate data for the selected year
    setContributionData(generatePatternedContributionData(selectedYear));
  }, [selectedYear]);

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
  };

  return (
    <div className="contribution-dashboard" style={{ 
      maxWidth: '1000px', 
      margin: '0 auto',
      padding: '24px',
      backgroundColor: 'white',
      borderRadius: '6px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      <div style={{ marginBottom: '16px' }}>
        <h2 style={{ 
          fontSize: '18px', 
          fontWeight: 'bold',
          color: '#24292f',
          marginBottom: '8px'
        }}>
          {selectedYear} Contribution Graph
        </h2>
        <p style={{ 
          fontSize: '14px', 
          color: '#57606a',
          marginBottom: '16px'
        }}>
          A GitHub-style visualization of your activity throughout the year
        </p>
        
        <YearSelector currentYear={selectedYear} onYearChange={handleYearChange} />
      </div>
      
      <div style={{ border: '1px solid #d0d7de', borderRadius: '6px', padding: '16px', backgroundColor: '#f6f8fa' }}>
        <ContributionGraph 
          data={contributionData} 
          year={selectedYear} 
          showTooltip={true} 
        />
      </div>
      
      <ActivitySummary data={contributionData} year={selectedYear} />
    </div>
  );
};

export default ContributionDashboard;