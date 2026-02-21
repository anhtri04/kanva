import React, { useCallback, useEffect } from 'react';
import { ServiceDefinition } from '../../data/services';
import { CanvasItem } from '../../types/canvas';
import { CanvasState } from '../../hooks/useCanvasState';
import { CanvasService } from './CanvasService';
import { IsometricGrid } from './IsometricGrid';

interface CanvasProps {
  canvasState: CanvasState;
}

export const Canvas: React.FC<CanvasProps> = ({ canvasState }) => {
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
  } = canvasState;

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
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, removeItem, undo, redo]);

  // Handle drop from left panel
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      
      const data = e.dataTransfer.getData('application/json');
      if (!data) return;

      try {
        const service: ServiceDefinition = JSON.parse(data);
        
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Adjust position to center the item on cursor
        const adjustedX = x - (service.type === 'container' ? (service.defaultWidth || 200) / 2 : 32);
        const adjustedY = y - (service.type === 'container' ? (service.defaultHeight || 150) / 2 : 32);
        
        addItem(service, { x: adjustedX, y: adjustedY });
      } catch (err) {
        console.error('Failed to parse dropped service:', err);
      }
    },
    [addItem]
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
        const deltaX = moveEvent.clientX - startX;
        const deltaY = moveEvent.clientY - startY;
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
    [items, updateItemPosition, pushAction]
  );

  // Get items that have no parent (top level)
  const topLevelItems = items.filter((item: CanvasItem) => !item.parentId);

  return (
    <div
      className="flex-1 bg-gray-50 relative overflow-auto"

      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={() => selectItem(null)}
    >
      <div className="min-w-[800px] min-h-[600px] w-full h-full relative">
        {/* Isometric Grid Background */}
        <IsometricGrid gridSize={60} lineColor="#d0d0d0" lineWidth={1} />
        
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
                />
              ));
            })()}
          </CanvasService>
        ))}

        {/* Empty state hint */}
        {items.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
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
