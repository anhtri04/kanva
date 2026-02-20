import React, { useState } from 'react';
import { ServiceSection } from './ServiceSection';
import './LeftPanel.css';

interface LeftPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}

export const LeftPanel: React.FC<LeftPanelProps> = ({ isOpen, onToggle, onOpen }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const sections = ['Networking', 'Database', 'Computing'];

  if (!isOpen) {
    return (
      <div className="left-panel collapsed" onClick={onOpen}>
        <div className="collapsed-indicator">Shapes</div>
      </div>
    );
  }

  return (
    <div className="left-panel open">
      <div className="panel-header">
        <span className="panel-title">Shapes</span>
        <button className="close-btn" onClick={onToggle} title="Close panel">
          ×
        </button>
      </div>
      
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search shapes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="sections-container">
        {sections.map(section => (
          <ServiceSection key={section} title={section} />
        ))}
      </div>
    </div>
  );
};
