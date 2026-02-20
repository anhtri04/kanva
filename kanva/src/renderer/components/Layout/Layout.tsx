import React from 'react';
import { LeftPanel } from '../LeftPanel';
import { RightPanel } from '../RightPanel';
import { BottomPanel } from '../BottomPanel';
import { Canvas } from '../Canvas';
import { usePanelState } from '../../hooks/usePanelState';
import './Layout.css';

export const Layout: React.FC = () => {
  const { leftOpen, rightOpen, toggleLeft, toggleRight, openLeft, openRight } = usePanelState();

  return (
    <div className="layout">
      <div className="main-area">
        <LeftPanel 
          isOpen={leftOpen} 
          onToggle={toggleLeft}
          onOpen={openLeft}
        />
        
        <div className="center-area">
          <Canvas />
          <BottomPanel />
        </div>
        
        <RightPanel 
          isOpen={rightOpen}
          onToggle={toggleRight}
          onOpen={openRight}
        />
      </div>
    </div>
  );
};
