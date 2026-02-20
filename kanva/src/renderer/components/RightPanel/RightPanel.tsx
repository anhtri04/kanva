import React from 'react';
import './RightPanel.css';

interface RightPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({ isOpen, onToggle, onOpen }) => {
  if (!isOpen) {
    return (
      <div className="right-panel collapsed" onClick={onOpen}>
        <div className="collapsed-indicator">Config</div>
      </div>
    );
  }

  return (
    <div className="right-panel open">
      <div className="panel-header">
        <span className="panel-title">Configuration</span>
        <button className="close-btn" onClick={onToggle} title="Close panel">
          ×
        </button>
      </div>
      
      <div className="panel-content">
        <div className="empty-state">
          Select a service to configure
        </div>
      </div>
    </div>
  );
};
