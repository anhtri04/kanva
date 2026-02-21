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
    <div className="w-screen h-screen flex flex-col overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        <LeftPanel 
          isOpen={leftOpen} 
          onToggle={toggleLeft}
          onOpen={openLeft}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Canvas canvasState={canvasState} />
          <BottomPanel />
        </div>
        
        <RightPanel 
          isOpen={rightOpen}
          onToggle={toggleRight}
          onOpen={openRight}
          selectedItem={canvasState.selectedId ? canvasState.getItemById(canvasState.selectedId) || null : null}
          onUpdateConfig={canvasState.updateItemConfig}
          onDeleteItem={canvasState.removeItem}
        />
      </div>
    </div>
  );
};
