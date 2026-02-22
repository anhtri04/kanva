import React from 'react';

interface IsometricGridProps {
  gridSize?: number;
  lineColor?: string;
  lineWidth?: number;
  canvasSize: number;
  zoom: number;
}

export const IsometricGrid: React.FC<IsometricGridProps> = ({
  gridSize = 60,
  lineColor = '#d0d0d0',
  lineWidth = 1,
  canvasSize,
  zoom,
}) => {
  // For isometric grid, we use a diamond pattern
  // Each diamond is 120x60 pixels (2:1 aspect ratio)
  const diamondWidth = gridSize * 2;
  const diamondHeight = gridSize;
  
  // Generate grid lines covering the entire canvas
  const lines: JSX.Element[] = [];
  let lineId = 0;
  
  // Calculate number of diamonds needed to cover canvas
  const cols = Math.ceil(canvasSize / diamondWidth) + 2;
  const rows = Math.ceil(canvasSize / diamondHeight) + 2;
  
  // Generate diagonal lines to create diamond pattern
  for (let row = -1; row < rows; row++) {
    for (let col = -1; col < cols; col++) {
      const centerX = col * diamondWidth + diamondWidth / 2;
      const centerY = row * diamondHeight + diamondHeight / 2;
      
      // Top point of diamond
      const topX = centerX;
      const topY = centerY - diamondHeight / 2;
      
      // Right point of diamond
      const rightX = centerX + diamondWidth / 2;
      const rightY = centerY;
      
      // Bottom point of diamond
      const bottomX = centerX;
      const bottomY = centerY + diamondHeight / 2;
      
      // Left point of diamond
      const leftX = centerX - diamondWidth / 2;
      const leftY = centerY;
      
      // Only render if within canvas bounds (with some padding)
      if (centerX >= -diamondWidth && centerX <= canvasSize + diamondWidth &&
          centerY >= -diamondHeight && centerY <= canvasSize + diamondHeight) {
        
        // Top-right edge (top to right)
        lines.push(
          <line
            key={`tr-${lineId++}`}
            x1={topX}
            y1={topY}
            x2={rightX}
            y2={rightY}
            stroke={lineColor}
            strokeWidth={lineWidth}
          />
        );
        
        // Bottom-right edge (right to bottom)
        lines.push(
          <line
            key={`br-${lineId++}`}
            x1={rightX}
            y1={rightY}
            x2={bottomX}
            y2={bottomY}
            stroke={lineColor}
            strokeWidth={lineWidth}
          />
        );
        
        // Bottom-left edge (bottom to left)
        lines.push(
          <line
            key={`bl-${lineId++}`}
            x1={bottomX}
            y1={bottomY}
            x2={leftX}
            y2={leftY}
            stroke={lineColor}
            strokeWidth={lineWidth}
          />
        );
        
        // Top-left edge (left to top)
        lines.push(
          <line
            key={`tl-${lineId++}`}
            x1={leftX}
            y1={leftY}
            x2={topX}
            y2={topY}
            stroke={lineColor}
            strokeWidth={lineWidth}
          />
        );
      }
    }
  }
  
  return (
    <svg
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      style={{ 
        transform: `scale(${zoom})`,
        transformOrigin: 'top left',
      }}
      viewBox={`0 0 ${canvasSize} ${canvasSize}`}
    >
      {lines}
    </svg>
  );
};
