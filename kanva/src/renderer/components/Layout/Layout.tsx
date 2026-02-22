import React, { useState, useCallback, useRef } from 'react';
import { LeftPanel } from '../LeftPanel';
import { RightPanel } from '../RightPanel';
import { BottomPanel } from '../BottomPanel';
import { Minimap } from '../Minimap';
import { Canvas } from '../Canvas';
import { usePanelState } from '../../hooks/usePanelState';
import { useCanvasState } from '../../hooks/useCanvasState';

// Large canvas size for infinite scrolling
const CANVAS_SIZE = 10000;

export const Layout: React.FC = () => {
  const { leftOpen, rightOpen, toggleLeft, toggleRight, openLeft, openRight } = usePanelState();
  const canvasState = useCanvasState();
  
  // Minimap state
  const [isMinimapOpen, setIsMinimapOpen] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  
  // Toggle minimap
  const toggleMinimap = useCallback(() => {
    setIsMinimapOpen(prev => !prev);
  }, []);
  
  // Handle canvas container ref
  const handleContainerRef = useCallback((ref: HTMLDivElement | null) => {
    scrollContainerRef.current = ref;
  }, []);
  
  // Handle minimap navigation
  const handleMinimapNavigate = useCallback((sceneX: number, sceneY: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      
      // Center the viewport on the clicked point
      const newScrollLeft = (sceneX * canvasState.viewport.zoom) - (containerWidth / 2);
      const newScrollTop = (sceneY * canvasState.viewport.zoom) - (containerHeight / 2);
      
      container.scrollTo({
        left: Math.max(0, newScrollLeft),
        top: Math.max(0, newScrollTop),
        behavior: 'smooth'
      });
    }
  }, [canvasState.viewport.zoom]);
  
  return (
    <div className="w-screen h-screen overflow-hidden relative">
      {/* Canvas as full background layer */}
      <div className="absolute inset-0 z-0">
        <Canvas 
          canvasState={canvasState} 
          onContainerRef={handleContainerRef}
        />
      </div>

      {/* Floating panels overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Left Panel */}
        <div className="pointer-events-auto absolute left-3 top-3 bottom-[66px]">
          <LeftPanel
            isOpen={leftOpen}
            onToggle={toggleLeft}
            onOpen={openLeft}
          />
        </div>

        {/* Right Panel - Top Right, 2/3 height when minimap open */}
        <div 
          className="pointer-events-auto absolute right-3 top-3 flex flex-col"
          style={{
            height: isMinimapOpen ? 'calc(66.67% - 8px)' : 'calc(100% - 66px)',
            maxHeight: 'calc(100vh - 24px)',
          }}
        >
          <RightPanel
            isOpen={rightOpen}
            onToggle={toggleRight}
            onOpen={openRight}
            selectedItem={canvasState.selectedId ? canvasState.getItemById(canvasState.selectedId) || null : null}
            onUpdateConfig={canvasState.updateItemConfig}
            onDeleteItem={canvasState.removeItem}
          />
        </div>

        {/* Minimap - Bottom Right, 1/3 height, independent of right panel */}
        {isMinimapOpen && (
          <div 
            className="pointer-events-auto absolute right-3"
            style={{
              top: 'calc(66.67% + 4px)',
              bottom: '66px',
              width: rightOpen ? '300px' : '40px',
            }}
          >
            {rightOpen ? (
              <Minimap
                items={canvasState.items}
                viewport={canvasState.viewport}
                canvasSize={CANVAS_SIZE}
                onNavigate={handleMinimapNavigate}
                isOpen={isMinimapOpen}
              />
            ) : (
              <div 
                className="h-full w-10 bg-white border border-gray-300 rounded-xl flex items-center justify-center cursor-pointer hover:bg-gray-50 shadow-sm"
                onClick={openRight}
              >
                <span className="text-xs font-medium text-gray-600 [writing-mode:vertical-rl] [text-orientation:mixed] rotate-180">
                  Map
                </span>
              </div>
            )}
          </div>
        )}

        {/* Bottom Panel - positioned at bottom between left and right panels */}
        <div
          className="pointer-events-auto absolute bottom-3 h-[50px]"
          style={{
            left: leftOpen ? '304px' : '64px',
            right: rightOpen ? (isMinimapOpen ? '324px' : '64px') : '64px',
          }}
        >
          <BottomPanel
            zoom={canvasState.viewport.zoom}
            onZoomIn={canvasState.zoomIn}
            onZoomOut={canvasState.zoomOut}
            onResetZoom={canvasState.resetZoom}
            isMinimapOpen={isMinimapOpen}
            onToggleMinimap={toggleMinimap}
            canUndo={canvasState.canUndo}
            canRedo={canvasState.canRedo}
            onUndo={canvasState.undo}
            onRedo={canvasState.redo}
          />
        </div>
      </div>
    </div>
  );
};
