import React from 'react';
import { TooltipProps } from './types';
import { formatTooltipDate } from './utils';

const Tooltip: React.FC<TooltipProps> = ({ day, position }) => {
  if (!day || !position) return null;

  const { count } = day;
  const formattedDate = formatTooltipDate(day.date);
  const contributionText = count === 1 ? 'contribution' : 'contributions';

  return (
    <div 
      className="contribution-tooltip"
      style={{
        position: 'fixed',
        left: `${position.x}px`,
        top: `${position.y - 45}px`,
        backgroundColor: '#24292e',
        color: 'white',
        padding: '8px 10px',
        borderRadius: '3px',
        fontSize: '12px',
        pointerEvents: 'none',
        zIndex: 100,
        boxShadow: '0 1px 5px rgba(0,0,0,0.2)',
        whiteSpace: 'nowrap',
        transform: 'translateX(-50%)',
      }}
    >
      <strong>{count} {contributionText}</strong> on {formattedDate}
      <div 
        style={{
          position: 'absolute',
          bottom: '-5px',
          left: '50%',
          marginLeft: '-5px',
          borderWidth: '5px 5px 0',
          borderStyle: 'solid',
          borderColor: '#24292e transparent transparent',
        }}
      />
    </div>
  );
};

export default Tooltip;