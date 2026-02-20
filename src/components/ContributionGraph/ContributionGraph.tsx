import React, { useState, useEffect } from 'react';
import Day from './Day';
import Tooltip from './Tooltip';
import { 
  ContributionGraphProps, 
  ContributionDay, 
  ContributionData, 
  TooltipProps 
} from './types';
import { 
  generatePatternedContributionData, 
  getWeeksData, 
  getMonthLabels 
} from './utils';

const ContributionGraph: React.FC<ContributionGraphProps> = ({ 
  data: providedData,
  year = new Date().getFullYear(),
  showTooltip = true
}) => {
  const [data, setData] = useState<ContributionData>({});
  const [tooltipState, setTooltipState] = useState<TooltipProps>({
    day: null,
    position: null
  });

  // Generate or use provided data
  useEffect(() => {
    if (providedData) {
      setData(providedData);
    } else {
      setData(generatePatternedContributionData(year));
    }
  }, [providedData, year]);

  const handleDayMouseEnter = (event: React.MouseEvent, day: ContributionDay) => {
    if (!showTooltip) return;
    
    const rect = event.currentTarget.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    
    setTooltipState({
      day,
      position: {
        x: rect.left + window.scrollX + rect.width / 2,
        y: rect.top + scrollTop
      }
    });
  };

  const handleDayMouseLeave = () => {
    setTooltipState({
      day: null,
      position: null
    });
  };

  // Process data for display
  const weeks = getWeeksData(data, year);
  const monthLabels = getMonthLabels(year);

  return (
    <div className="contribution-graph-container" style={{ position: 'relative', padding: '10px 0', fontSize: '12px' }}>
      <div style={{ display: 'flex' }}>
        {/* Day labels */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'space-between', 
          marginRight: '4px',
          marginTop: '33px', // Align with the graph cells
          width: '30px', 
          textAlign: 'right',
          color: '#7a7a7a'
        }}>
          <div>Mon</div>
          <div style={{ marginTop: '12px' }}>Wed</div>
          <div style={{ marginTop: '12px' }}>Fri</div>
        </div>
        
        {/* Graph and month labels */}
        <div>
          {/* Month labels */}
          <div style={{ 
            display: 'flex', 
            marginLeft: '4px',
            marginBottom: '20px', // Increased spacing between month labels and squares
            color: '#7a7a7a',
            position: 'relative',
            height: '20px' // Fixed height for month labels
          }}>
            {monthLabels.map((label, idx) => (
              <div 
                key={idx} 
                style={{ 
                  position: 'absolute',
                  left: `${label.index * 14 + 34}px`, // Account for day labels width and spacing
                  whiteSpace: 'nowrap' // Prevent month names from wrapping
                }}
              >
                {label.month}
              </div>
            ))}
          </div>
          
          {/* Contribution cells */}
          <div style={{ display: 'flex', position: 'relative' }}>
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} style={{ display: 'flex', flexDirection: 'column' }}>
                {week.map((day, dayIndex) => (
                  <Day 
                    key={dayIndex}
                    day={day}
                    onMouseEnter={handleDayMouseEnter}
                    onMouseLeave={handleDayMouseLeave}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'flex-end',
        marginTop: '16px',
        fontSize: '11px',
        color: '#7a7a7a'
      }}>
        <span style={{ marginRight: '6px' }}>Less</span>
        {[0, 1, 2, 3, 4].map(level => (
          <div 
            key={level}
            style={{
              width: '10px',
              height: '10px',
              backgroundColor: level === 0 ? '#ebedf0' :
                level === 1 ? '#9be9a8' :
                level === 2 ? '#40c463' :
                level === 3 ? '#30a14e' : '#216e39',
              margin: '0 2px',
              borderRadius: '2px'
            }}
          />
        ))}
        <span style={{ marginLeft: '6px' }}>More</span>
      </div>
      
      {/* Tooltip */}
      {showTooltip && <Tooltip day={tooltipState.day} position={tooltipState.position} />}
    </div>
  );
};

export default ContributionGraph;