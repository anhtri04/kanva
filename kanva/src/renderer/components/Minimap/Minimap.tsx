import React, { useCallback, useRef, useEffect, useState } from 'react';
import { CanvasItem } from '../../types/canvas';
import { Viewport } from '../../hooks/useCanvasState';
import { getServiceById } from '../../data/services';

interface MinimapProps {
  items: CanvasItem[];
  viewport: Viewport;
  canvasSize: number;
  onNavigate: (x: number, y: number) => void;
  isOpen: boolean;
}

const getItemColor = (item: CanvasItem): string => {
  const service = getServiceById(item.serviceId);
  if (!service) return '#9CA3AF';
  
  if (service.type === 'container') {
    switch (service.id) {
      case 'vpc': return '#8C4FFF';
      case 'availability-zone': return '#FF9900';
      case 'subnet-private': return '#00A4A6';
      case 'subnet-public': return '#7AA116';
      case 'security-group': return '#9AA0A6';
      default: return '#9CA3AF';
    }
  }
  
  switch (service.category) {
    case 'Networking': return '#8C4FFF';
    case 'Computing': return '#FF9900';
    case 'Database': return '#527FFF';
    default: return '#9CA3AF';
  }
};

export const Minimap: React.FC<MinimapProps> = ({
  items,
  viewport,
  canvasSize,
  onNavigate,
  isOpen,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 300, height: 200 });
  
  // Update dimensions when container resizes
  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    
    updateDimensions();
    
    const resizeObserver = new ResizeObserver(updateDimensions);
    resizeObserver.observe(containerRef.current);
    
    return () => resizeObserver.disconnect();
  }, []);
  
  // Calculate scale for minimap to fit everything
  const scale = Math.min(
    dimensions.width / canvasSize,
    dimensions.height / canvasSize
  );
  
  // Calculate minimap dimensions
  const minimapWidth = canvasSize * scale;
  const minimapHeight = canvasSize * scale;
  
  // Calculate viewport rectangle in minimap coordinates
  const viewportWidth = (window.innerWidth / viewport.zoom) * scale;
  const viewportHeight = (window.innerHeight / viewport.zoom) * scale;
  const viewportX = (-viewport.scrollX * viewport.zoom) * scale;
  const viewportY = (-viewport.scrollY * viewport.zoom) * scale;
  
  // Handle click to navigate
  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    // Convert minimap coordinates to scene coordinates
    const sceneX = clickX / scale;
    const sceneY = clickY / scale;
    
    onNavigate(sceneX, sceneY);
  }, [scale, onNavigate]);
  
  if (!isOpen) return null;
  
  return (
    <div 
      ref={containerRef}
      className="h-full w-full bg-white border border-gray-300 rounded-xl overflow-hidden cursor-pointer"
      onClick={handleClick}
    >
      <div
        className="relative"
        style={{
          width: minimapWidth,
          height: minimapHeight,
        }}
      >
        {/* Items */}
        {items.map(item => {
          const color = getItemColor(item);
          const itemX = item.position.x * scale;
          const itemY = item.position.y * scale;
          
          if (item.size) {
            const itemWidth = Math.max(2, item.size.width * scale);
            const itemHeight = Math.max(2, item.size.height * scale);
            return (
              <div
                key={item.id}
                className="absolute"
                style={{
                  left: itemX,
                  top: itemY,
                  width: itemWidth,
                  height: itemHeight,
                  backgroundColor: `${color}40`,
                  border: `1px solid ${color}`,
                }}
              />
            );
          }
          
          return (
            <div
              key={item.id}
              className="absolute rounded-full"
              style={{
                left: itemX - 2,
                top: itemY - 2,
                width: 4,
                height: 4,
                backgroundColor: color,
              }}
            />
          );
        })}
        
        {/* Viewport Indicator */}
        <div
          className="absolute border-2 border-blue-500 bg-blue-500/10 pointer-events-none"
          style={{
            left: viewportX,
            top: viewportY,
            width: Math.max(10, viewportWidth),
            height: Math.max(10, viewportHeight),
          }}
        />
      </div>
    </div>
  );
};
