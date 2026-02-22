import React, { useState, useRef, useEffect } from 'react';
import { CanvasItem } from '../../types/canvas';
import { ServiceDefinition } from '../../data/services';
import { Action } from '../../actions/types';

interface ContainerBoxProps {
  item: CanvasItem;
  service: ServiceDefinition;
  isSelected: boolean;
  onSelect: () => void;
  onDragStart: (e: React.MouseEvent) => void;
  onResize: (width: number, height: number) => void;
  pushAction: (action: Action, description: string) => void;
  children?: React.ReactNode;
  zoom: number;
}

const AWS_COLORS = {
  vpc: '#8C4FFF',
  availabilityZone: '#FF9900',
  privateSubnet: '#00A4A6',
  publicSubnet: '#7AA116',
  securityGroup: '#9AA0A6',
};

// Grid constants: pattern is 120×60
const GRID_WIDTH = 120;
const GRID_HEIGHT = 60;

export const ContainerBox: React.FC<ContainerBoxProps> = ({
  item,
  service,
  isSelected,
  onSelect,
  onDragStart,
  onResize,
  pushAction,
  children,
  zoom,
}) => {
  const [isResizing, setIsResizing] = useState(false);
  const [resizeEdge, setResizeEdge] = useState<'ne' | 'se' | 'sw' | 'nw' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const resizeDataRef = useRef<{
    initialWidth: number;
    initialHeight: number;
    currentWidth: number;
    currentHeight: number;
    startX: number;
    startY: number;
  } | null>(null);

  useEffect(() => {
    if (!isResizing || !resizeEdge) {
      resizeDataRef.current = null;
      return;
    }
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!resizeDataRef.current) return;
      
      const deltaX = e.clientX - resizeDataRef.current.startX;
      const deltaY = e.clientY - resizeDataRef.current.startY;
      
      let newWidth = resizeDataRef.current.currentWidth;
      let newHeight = resizeDataRef.current.currentHeight;
      
      switch (resizeEdge) {
        case 'ne':
          newHeight = Math.max(service.minHeight || 60, resizeDataRef.current.initialHeight - deltaY);
          break;
        case 'se':
          newWidth = Math.max(service.minWidth || 120, resizeDataRef.current.initialWidth + deltaX);
          break;
        case 'sw':
          newHeight = Math.max(service.minHeight || 60, resizeDataRef.current.initialHeight + deltaY);
          break;
        case 'nw':
          newWidth = Math.max(service.minWidth || 120, resizeDataRef.current.initialWidth - deltaX);
          break;
      }
      
      resizeDataRef.current.currentWidth = newWidth;
      resizeDataRef.current.currentHeight = newHeight;
      
      if (containerRef.current) {
        containerRef.current.style.width = `${newWidth}px`;
        containerRef.current.style.height = `${newHeight}px`;
      }
    };

    const handleMouseUp = () => {
      if (!resizeDataRef.current) return;
      
      const { initialWidth, initialHeight, currentWidth, currentHeight } = resizeDataRef.current;
      const hasResized = currentWidth !== initialWidth || currentHeight !== initialHeight;
      
      if (hasResized) {
        onResize(currentWidth, currentHeight);
        pushAction(
          {
            type: 'RESIZE_SERVICE',
            itemId: item.id,
            from: { width: initialWidth, height: initialHeight },
            to: { width: currentWidth, height: currentHeight },
          },
          `Resize ${item.config.name || 'container'}`
        );
      }
      
      resizeDataRef.current = null;
      setIsResizing(false);
      setResizeEdge(null);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, resizeEdge]);

  const handleResizeStart = (edge: 'ne' | 'se' | 'sw' | 'nw') => (e: React.MouseEvent) => {
    e.stopPropagation();
    resizeDataRef.current = {
      initialWidth: item.size?.width || 240,
      initialHeight: item.size?.height || 120,
      currentWidth: item.size?.width || 240,
      currentHeight: item.size?.height || 120,
      startX: e.clientX,
      startY: e.clientY,
    };
    setResizeEdge(edge);
    setIsResizing(true);
  };

  const getContainerColor = () => {
    switch (service.id) {
      case 'vpc': return AWS_COLORS.vpc;
      case 'availability-zone': return AWS_COLORS.availabilityZone;
      case 'subnet-private': return AWS_COLORS.privateSubnet;
      case 'subnet-public': return AWS_COLORS.publicSubnet;
      case 'security-group': return AWS_COLORS.securityGroup;
      default: return '#9CA3AF';
    }
  };

  const color = getContainerColor();
  
  // Force same grid units in both directions to maintain 2:1 aspect ratio
  // This ensures diamond edges have slope ±0.5 matching the isometric grid
  const gridUnits = Math.max(2, Math.round(
    Math.max(
      (item.size?.width || 240) / GRID_WIDTH,
      (item.size?.height || 120) / GRID_HEIGHT
    )
  ));

  const width = gridUnits * GRID_WIDTH * zoom;
  const height = gridUnits * GRID_HEIGHT * zoom;

  return (
    <div
      ref={containerRef}
      className={`absolute ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
      style={{
        left: item.position.x * zoom,
        top: item.position.y * zoom,
        width: width,
        height: height,
      }}
      onMouseDown={(e) => {
        e.stopPropagation();
        onSelect();
        onDragStart(e);
      }}
    >
      {/* SVG Diamond Container */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox={`0 0 ${width} ${height}`}
        style={{ overflow: 'visible' }}
      >
        <path
          d={`M ${width/2},0 L ${width},${height/2} L ${width/2},${height} L 0,${height/2} Z`}
          fill="transparent"
          stroke={color}
          strokeWidth="3"
          strokeDasharray={service.id === 'availability-zone' ? '8,4' : 'none'}
        />

        {/* Edge resize handles */}
        <line
          x1={width/2} y1={0} x2={width} y2={height/2}
          stroke="transparent"
          strokeWidth="12"
          style={{ cursor: 'ne-resize' }}
          onMouseDown={handleResizeStart('ne')}
        />
        <line
          x1={width} y1={height/2} x2={width/2} y2={height}
          stroke="transparent"
          strokeWidth="12"
          style={{ cursor: 'se-resize' }}
          onMouseDown={handleResizeStart('se')}
        />
        <line
          x1={width/2} y1={height} x2={0} y2={height/2}
          stroke="transparent"
          strokeWidth="12"
          style={{ cursor: 'sw-resize' }}
          onMouseDown={handleResizeStart('sw')}
        />
        <line
          x1={0} y1={height/2} x2={width/2} y2={0}
          stroke="transparent"
          strokeWidth="12"
          style={{ cursor: 'nw-resize' }}
          onMouseDown={handleResizeStart('nw')}
        />
      </svg>

      {/* Label at top */}
      <div
        className="absolute px-2 py-1 text-xs font-medium text-white rounded whitespace-nowrap pointer-events-none"
        style={{
          backgroundColor: color,
          left: '50%',
          top: '-25px',
          transform: 'translateX(-50%)',
        }}
      >
        {item.config.name || service.name}
      </div>

      {/* Content area */}
      <div
        className="absolute overflow-visible"
        style={{
          left: width * 0.15,
          top: height * 0.15,
          width: width * 0.7,
          height: height * 0.7,
        }}
      >
        {children}
      </div>
    </div>
  );
};
