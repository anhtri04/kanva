import React, { useState } from 'react';

interface ServiceSectionProps {
  title: string;
}

export const ServiceSection: React.FC<ServiceSectionProps> = ({ title }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-gray-200">
      <div 
        className="flex items-center justify-between px-4 py-3 cursor-pointer select-none transition-colors hover:bg-gray-100" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm font-medium text-gray-700">{title}</span>
        <span className={`text-xs text-gray-600 transition-transform duration-200 ${!isOpen ? '-rotate-90' : ''}`}>▼</span>
      </div>
      {isOpen && (
        <div className="px-4 py-2 min-h-[60px]">
          <div className="text-gray-500 text-xs text-center py-5">Services coming soon...</div>
        </div>
      )}
    </div>
  );
};
