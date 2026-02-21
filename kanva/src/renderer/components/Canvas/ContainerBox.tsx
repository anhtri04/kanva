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
}

export const ContainerBox: React.FC<ContainerBoxProps> = ({
  item,
  service,
  isSelected,
  onSelect,
  onDragStart,
  onResize,
  pushAction,
  children,
}) => {
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const initialSizeRef = useRef({ width: item.size?.width || 200, height: item.size?.height || 150 });
  const currentSizeRef = useRef({ width: item.size?.width || 200, height: item.size?.height || 150 });

  // Handle resize
  useEffect(() => {
    if (!isResizing) return;
    
    // Capture initial size when resize starts
    initialSizeRef.current = { 
      width: item.size?.width || 200, 
      height: item.size?.height || 150 
    };
    currentSizeRef.current = { ...initialSizeRef.current };

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const newWidth = Math.max(
        service.minWidth || 100,
        e.clientX - rect.left
      );
      const newHeight = Math.max(
        service.minHeight || 100,
        e.clientY - rect.top
      );
      
      // Track current size in ref
      currentSizeRef.current = { width: newWidth, height: newHeight };
      
      onResize(newWidth, newHeight);
    };

    const handleMouseUp = () => {
      const finalSize = currentSizeRef.current;
      const hasResized = 
        finalSize.width !== initialSizeRef.current.width ||
        finalSize.height !== initialSizeRef.current.height;
      
      if (hasResized) {
        pushAction(
          {
            type: 'RESIZE_SERVICE',
            itemId: item.id,
            from: initialSizeRef.current,
            to: finalSize,
          },
          `Resize ${item.config.name || 'container'}`
        );
      }
      
      setIsResizing(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, service.minWidth, service.minHeight, onResize, pushAction, item.id, item.config.name, item.size]);

  // Determine background color based on variant (for subnets)
  const getBgColor = () => {
    if (service.variant === 'private') return 'bg-green-50';
    if (service.variant === 'public') return 'bg-blue-50';
    return 'bg-gray-50';
  };

  const getBorderColor = () => {
    if (service.variant === 'private') return 'border-green-300';
    if (service.variant === 'public') return 'border-blue-300';
    return 'border-gray-300';
  };

  return (
    <div
      ref={containerRef}
      className={`absolute ${getBgColor()} ${getBorderColor()} border-2 rounded-lg ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      }`}
      style={{
        left: item.position.x,
        top: item.position.y,
        width: item.size?.width || 200,
        height: item.size?.height || 150,
      }}
      onMouseDown={(e) => {
        // Only drag if clicking on the header area, not children
        if (e.target === containerRef.current || (e.target as HTMLElement).classList.contains('container-header')) {
          e.stopPropagation();
          onSelect();
          onDragStart(e);
        }
      }}
    >
      {/* Header */}
      <div className="container-header flex items-center justify-between px-3 py-2 border-b border-inherit cursor-move">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5">
            <img
              src={service.iconPath}
              alt={service.name}
              className="w-full h-full object-contain"
              draggable={false}
            />
          </div>
          <span className="text-sm font-medium text-gray-700">
            {item.config.name || service.name}
          </span>
        </div>
      </div>

      {/* Content area for nested items */}
      <div className="relative flex-1 p-2 overflow-hidden" style={{ height: 'calc(100% - 40px)' }}>
        {children}
      </div>

      {/* Resize handle */}
      <div
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize bg-gray-400/50 hover:bg-gray-500/50"
        style={{
          clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
        }}
        onMouseDown={(e) => {
          e.stopPropagation();
          setIsResizing(true);
        }}
      />
    </div>
  );
};
