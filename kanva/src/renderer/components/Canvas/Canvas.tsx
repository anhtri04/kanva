import React from 'react';

export const Canvas: React.FC = () => {
  return (
    <div 
      className="flex-1 relative overflow-auto"
      style={{
        backgroundColor: '#fafafa',
        backgroundImage: 'radial-gradient(circle, #ddd 1px, transparent 1px)',
        backgroundSize: '20px 20px'
      }}
    >
      <div className="w-full h-full min-w-[800px] min-h-[600px]">
        {/* Canvas content will be added later */}
      </div>
    </div>
  );
};
