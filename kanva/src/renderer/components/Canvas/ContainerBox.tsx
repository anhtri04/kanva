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
  const resizeDataRef = useRef<{
    initialWidth: number;
    initialHeight: number;
    currentWidth: number;
    currentHeight: number;
  } | null>(null);

  // Handle resize
  useEffect(() => {
    if (!isResizing) {
      resizeDataRef.current = null;
      return;
    }
    
    // Capture initial size only once when resize starts
    if (!resizeDataRef.current) {
      resizeDataRef.current = {
        initialWidth: item.size?.width || 200,
        initialHeight: item.size?.height || 150,
        currentWidth: item.size?.width || 200,
        currentHeight: item.size?.height || 150,
      };
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !resizeDataRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const newWidth = Math.max(
        service.minWidth || 100,
        e.clientX - rect.left
      );
      const newHeight = Math.max(
        service.minHeight || 100,
        e.clientY - rect.top
      );
      
      // Update current size in ref
      resizeDataRef.current.currentWidth = newWidth;
      resizeDataRef.current.currentHeight = newHeight;
      
      onResize(newWidth, newHeight);
    };

    const handleMouseUp = () => {
      if (!resizeDataRef.current) return;
      
      const { initialWidth, initialHeight, currentWidth, currentHeight } = resizeDataRef.current;
      const hasResized = currentWidth !== initialWidth || currentHeight !== initialHeight;
      
      if (hasResized) {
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
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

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
