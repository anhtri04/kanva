import React from 'react';
import { LeftPanel } from '../LeftPanel';
import { RightPanel } from '../RightPanel';
import { BottomPanel } from '../BottomPanel';
import { Canvas } from '../Canvas';
import { usePanelState } from '../../hooks/usePanelState';
import { useCanvasState } from '../../hooks/useCanvasState';

export const Layout: React.FC = () => {
  const { leftOpen, rightOpen, toggleLeft, toggleRight, openLeft, openRight } = usePanelState();
  const canvasState = useCanvasState();

  return (
    <div className="w-screen h-screen overflow-hidden relative">
      {/* Canvas as full background layer */}
      <div className="absolute inset-0 z-0">
        <Canvas canvasState={canvasState} />
      </div>

      {/* Floating panels overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Left Panel */}
        <div className="pointer-events-auto absolute left-3 top-3 bottom-3">
          <LeftPanel
            isOpen={leftOpen}
            onToggle={toggleLeft}
            onOpen={openLeft}
          />
        </div>

        {/* Right Panel */}
        <div className="pointer-events-auto absolute right-3 top-3 bottom-3">
          <RightPanel
            isOpen={rightOpen}
            onToggle={toggleRight}
            onOpen={openRight}
            selectedItem={canvasState.selectedId ? canvasState.getItemById(canvasState.selectedId) || null : null}
            onUpdateConfig={canvasState.updateItemConfig}
            onDeleteItem={canvasState.removeItem}
          />
        </div>

        {/* Bottom Panel - positioned at bottom between left and right panels */}
        <div
          className="pointer-events-auto absolute bottom-3 h-[50px]"
          style={{
            left: leftOpen ? '304px' : '64px',  // 12px margin + panel width + 12px gap
            right: rightOpen ? '324px' : '64px'  // 12px margin + panel width + 12px gap
          }}
        >
          <BottomPanel />
        </div>
      </div>
    </div>
  );
};
