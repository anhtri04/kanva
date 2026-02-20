import React from 'react';

interface RightPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({ isOpen, onToggle, onOpen }) => {
  if (!isOpen) {
    return (
      <div 
        className="h-full bg-gray-100 border-l border-gray-300 flex flex-col transition-all duration-300 ease-in-out overflow-hidden w-10 cursor-pointer hover:bg-gray-200" 
        onClick={onOpen}
      >
        <div className="w-full h-full flex items-center justify-center [writing-mode:vertical-rl] [text-orientation:mixed] text-xs font-medium text-gray-600 select-none rotate-180">
          Config
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-100 border-l border-gray-300 flex flex-col transition-all duration-300 ease-in-out overflow-hidden w-[300px]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300 bg-white">
        <span className="text-sm font-semibold text-gray-800">Configuration</span>
        <button 
          className="bg-transparent border-0 text-lg cursor-pointer text-gray-600 w-6 h-6 flex items-center justify-center rounded transition-colors hover:bg-gray-100 hover:text-gray-800" 
          onClick={onToggle} 
          title="Close panel"
        >
          ×
        </button>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="text-gray-500 text-sm text-center mt-10">
          Select a service to configure
        </div>
      </div>
    </div>
  );
};
