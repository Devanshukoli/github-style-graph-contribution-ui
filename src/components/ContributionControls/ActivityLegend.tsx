import React from 'react';

const ActivityLegend: React.FC = () => {
  return (
    <div className="activity-legend" style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        fontSize: '12px',
        color: '#57606a',
        display: 'flex',
        alignItems: 'center',
        gap: '4px'
      }}>
        <span>Activity Legend:</span>
        <div style={{ display: 'flex', alignItems: 'center', marginLeft: '8px' }}>
          <span style={{ marginRight: '4px' }}>Less</span>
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
          <span style={{ marginLeft: '4px' }}>More</span>
        </div>
      </div>
    </div>
  );
};

export default ActivityLegend;