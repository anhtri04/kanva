import React, { useCallback, useEffect, useRef } from 'react';
import { ServiceDefinition } from '../../data/services';
import { CanvasItem } from '../../types/canvas';
import { CanvasState } from '../../hooks/useCanvasState';
import { CanvasService } from './CanvasService';
import { IsometricGrid } from './IsometricGrid';

interface CanvasProps {
  canvasState: CanvasState;
  onContainerRef?: (ref: HTMLDivElement | null) => void;
}

// Large canvas size for infinite scrolling
const CANVAS_SIZE = 10000;
const CANVAS_CENTER = CANVAS_SIZE / 2;

export const Canvas: React.FC<CanvasProps> = ({ canvasState, onContainerRef }) => {
  const {
    items,
    selectedId,
    addItem,
    removeItem,
    updateItemPosition,
    updateItemSize,
    selectItem,
    getChildItems,
    undo,
    redo,
    pushAction,
    viewport,
    setViewport,
    viewportToScene,
    zoomIn,
    zoomOut,
    resetZoom,
  } = canvasState;
  
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Pass container ref to parent for minimap navigation
  useEffect(() => {
    if (onContainerRef) {
      onContainerRef(containerRef.current);
    }
  }, [onContainerRef]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't handle shortcuts if user is typing in an input
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }

      // Delete selected item
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        e.preventDefault();
        removeItem(selectedId);
        return;
      }

      // Undo: Ctrl+Z or Cmd+Z
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
        return;
      }

      // Redo: Ctrl+Y or Ctrl+Shift+Z or Cmd+Shift+Z
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        redo();
        return;
      }
      
      // Zoom In: Ctrl+Plus or Ctrl+Equal
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '=')) {
        e.preventDefault();
        zoomIn();
        return;
      }
      
      // Zoom Out: Ctrl+Minus
      if ((e.ctrlKey || e.metaKey) && e.key === '-') {
        e.preventDefault();
        zoomOut();
        return;
      }
      
      // Reset Zoom: Ctrl+0
      if ((e.ctrlKey || e.metaKey) && e.key === '0') {
        e.preventDefault();
        resetZoom();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, removeItem, undo, redo, zoomIn, zoomOut, resetZoom]);

  // Handle drop from left panel
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      
      const data = e.dataTransfer.getData('application/json');
      if (!data) return;

      try {
        const service: ServiceDefinition = JSON.parse(data);
        
        const rect = e.currentTarget.getBoundingClientRect();
        // Get viewport coordinates (relative to container)
        const viewportX = e.clientX - rect.left;
        const viewportY = e.clientY - rect.top;
        
        // Convert to scene coordinates (infinite canvas space)
        const scenePos = viewportToScene(viewportX, viewportY);
        
        // Adjust position to center the item on cursor
        const adjustedX = scenePos.x - (service.type === 'container' ? (service.defaultWidth || 200) / 2 : 32);
        const adjustedY = scenePos.y - (service.type === 'container' ? (service.defaultHeight || 150) / 2 : 32);
        
        addItem(service, { x: adjustedX, y: adjustedY });
      } catch (err) {
        console.error('Failed to parse dropped service:', err);
      }
    },
    [addItem, viewportToScene]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  // Handle item drag start
  const handleItemDragStart = useCallback(
    (itemId: string, e: React.MouseEvent) => {
      const item = items.find((i: CanvasItem) => i.id === itemId);
      if (!item) return;

      const startX = e.clientX;
      const startY = e.clientY;
      const initialX = item.position.x;
      const initialY = item.position.y;
      
      // Track current position with a mutable variable (avoids stale closure)
      let currentX = initialX;
      let currentY = initialY;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        // Calculate delta in viewport space, then convert to scene space
        const deltaX = (moveEvent.clientX - startX) / viewport.zoom;
        const deltaY = (moveEvent.clientY - startY) / viewport.zoom;
        currentX = initialX + deltaX;
        currentY = initialY + deltaY;

        updateItemPosition(itemId, { x: currentX, y: currentY });
      };

      const handleMouseUp = () => {
        const hasMoved = currentX !== initialX || currentY !== initialY;

        if (hasMoved) {
          pushAction(
            {
              type: 'MOVE_SERVICE',
              itemId,
              from: { x: initialX, y: initialY },
              to: { x: currentX, y: currentY },
            },
            `Move ${item.config.name || 'item'}`
          );
        }

        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [items, updateItemPosition, pushAction, viewport.zoom]
  );

  // Get items that have no parent (top level)
  const topLevelItems = items.filter((item: CanvasItem) => !item.parentId);

  // Handle scroll to update viewport
  const handleScroll = useCallback(() => {
    if (containerRef.current) {
      const { scrollLeft, scrollTop } = containerRef.current;
      // Invert scroll values to match our coordinate system
      // scrollLeft increases as we scroll right, so scene moves left (negative)
      setViewport({
        ...viewport,
        scrollX: -scrollLeft / viewport.zoom,
        scrollY: -scrollTop / viewport.zoom,
      });
    }
  }, [viewport, setViewport]);
  
  // Handle wheel for zoom (Ctrl+Scroll)
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      if (e.deltaY < 0) {
        zoomIn();
      } else {
        zoomOut();
      }
    }
  }, [zoomIn, zoomOut]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative overflow-auto"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={() => selectItem(null)}
      onScroll={handleScroll}
      onWheel={handleWheel}
    >
      <div 
        className="relative"
        style={{
          width: CANVAS_SIZE,
          height: CANVAS_SIZE,
        }}
      >
        {/* Isometric Grid Background */}
        <IsometricGrid 
          gridSize={60} 
          lineColor="#d0d0d0" 
          lineWidth={1}
          canvasSize={CANVAS_SIZE}
          zoom={viewport.zoom}
        />
        
        {/* Render top-level items */}
        {topLevelItems.map((item: CanvasItem) => (
          <CanvasService
            key={item.id}
            item={item}
            isSelected={selectedId === item.id}
            onSelect={() => selectItem(item.id)}
            onDragStart={(e) => handleItemDragStart(item.id, e)}
            onResize={(width, height) => updateItemSize(item.id, { width, height })}
            pushAction={pushAction}
            zoom={viewport.zoom}
          >
            {/* Render child items inside containers */}
            {(() => {
              const childItems = getChildItems(item.id);
              return childItems.map((childItem: CanvasItem) => (
                <CanvasService
                  key={childItem.id}
                  item={childItem}
                  isSelected={selectedId === childItem.id}
                  onSelect={() => selectItem(childItem.id)}
                  onDragStart={(e) => handleItemDragStart(childItem.id, e)}
                  onResize={(width, height) => updateItemSize(childItem.id, { width, height })}
                  pushAction={pushAction}
                  zoom={viewport.zoom}
                />
              ));
            })()}
          </CanvasService>
        ))}

        {/* Empty state hint */}
        {items.length === 0 && (
          <div 
            className="absolute flex items-center justify-center pointer-events-none"
            style={{
              left: CANVAS_CENTER - 200,
              top: CANVAS_CENTER - 50,
              width: 400,
            }}
          >
            <div className="text-gray-400 text-center">
              <div className="text-lg mb-2">Drag services from the left panel</div>
              <div className="text-sm">Drop them here to build your architecture</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
