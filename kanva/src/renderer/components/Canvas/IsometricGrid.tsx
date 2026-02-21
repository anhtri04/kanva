import React from 'react';

interface IsometricGridProps {
  gridSize?: number;
  lineColor?: string;
  lineWidth?: number;
}

export const IsometricGrid: React.FC<IsometricGridProps> = ({
  gridSize = 60,
  lineColor = '#d0d0d0',
  lineWidth = 1,
}) => {
  // For a proper connecting isometric grid, we need:
  // Two diagonal directions that intersect to form diamonds
  const spacing = gridSize;
  
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ minWidth: '100%', minHeight: '100%' }}
    >
      <defs>
        <pattern
          id="isometricGrid"
          width={spacing * 2}
          height={spacing}
          patternUnits="userSpaceOnUse"
        >
          {/* 
            Isometric diamond pattern:
            - Two diagonal lines crossing at the top center
            - These connect with neighboring cells to form a continuous grid
          */}
          
          {/* Diagonal line: from left-middle to top-center */}
          <line
            x1="0"
            y1={spacing / 2}
            x2={spacing}
            y2="0"
            stroke={lineColor}
            strokeWidth={lineWidth}
          />
          
          {/* Diagonal line: from top-center to right-middle */}
          <line
            x1={spacing}
            y1="0"
            x2={spacing * 2}
            y2={spacing / 2}
            stroke={lineColor}
            strokeWidth={lineWidth}
          />
          
          {/* Diagonal line: from left-middle to bottom-center */}
          <line
            x1="0"
            y1={spacing / 2}
            x2={spacing}
            y2={spacing}
            stroke={lineColor}
            strokeWidth={lineWidth}
          />
          
          {/* Diagonal line: from bottom-center to right-middle */}
          <line
            x1={spacing}
            y1={spacing}
            x2={spacing * 2}
            y2={spacing / 2}
            stroke={lineColor}
            strokeWidth={lineWidth}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#isometricGrid)" />
    </svg>
  );
};
