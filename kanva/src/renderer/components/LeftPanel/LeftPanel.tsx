import React, { useState } from 'react';
import { ServiceSection } from './ServiceSection';
import { CATEGORIES } from '../../data/services';

interface LeftPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}

export const LeftPanel: React.FC<LeftPanelProps> = ({ isOpen, onToggle, onOpen }) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) {
    return (
      <div
        className="h-full bg-white border border-gray-300 rounded-xl flex flex-col transition-all duration-300 ease-in-out overflow-hidden w-10 cursor-pointer hover:bg-gray-50 shadow-sm"
        onClick={onOpen}
      >
        <div className="w-full h-full flex items-center justify-center [writing-mode:vertical-rl] [text-orientation:mixed] text-xs font-medium text-gray-600 select-none">
          Shapes
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white border border-gray-300 rounded-xl flex flex-col transition-all duration-300 ease-in-out overflow-hidden w-[280px] shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300 bg-white">
        <span className="text-sm font-semibold text-gray-800">Shapes</span>
        <button 
          className="bg-transparent border-0 text-lg cursor-pointer text-gray-600 w-6 h-6 flex items-center justify-center rounded transition-colors hover:bg-gray-100 hover:text-gray-800" 
          onClick={onToggle} 
          title="Close panel"
        >
          ×
        </button>
      </div>
      
      <div className="px-4 py-3 border-b border-gray-300">
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm outline-none transition-colors focus:border-blue-500"
          placeholder="Search services..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {CATEGORIES.map(category => (
          <ServiceSection key={category} category={category} searchQuery={searchQuery} />
        ))}
      </div>
    </div>
  );
};
