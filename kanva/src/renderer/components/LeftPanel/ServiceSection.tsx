import React, { useState } from 'react';

interface ServiceSectionProps {
  title: string;
}

export const ServiceSection: React.FC<ServiceSectionProps> = ({ title }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="service-section">
      <div 
        className="section-header" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="section-title">{title}</span>
        <span className={`section-arrow ${!isOpen ? 'collapsed' : ''}`}>▼</span>
      </div>
      {isOpen && (
        <div className="section-content">
          <div className="section-placeholder">Services coming soon...</div>
        </div>
      )}
    </div>
  );
};
