import React from 'react';

interface BottomPanelProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  isMinimapOpen: boolean;
  onToggleMinimap: () => void;
}

export const BottomPanel: React.FC<BottomPanelProps> = ({
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  isMinimapOpen,
  onToggleMinimap,
}) => {
  // Format zoom as percentage
  const zoomPercent = Math.round(zoom * 100);
  
  return (
    <div className="h-[50px] bg-white border border-gray-300 rounded-xl flex items-center justify-between px-4 shadow-sm">
      {/* Left spacer for symmetry */}
      <div className="w-[100px]" />
      
      {/* Center - Zoom Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={onZoomOut}
          className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 active:bg-gray-200 transition-colors text-gray-700 font-semibold"
          title="Zoom Out"
        >
          −
        </button>
        
        <button
          onClick={onResetZoom}
          className="px-3 py-1 min-w-[60px] text-center text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          title="Reset Zoom (Ctrl+0)"
        >
          {zoomPercent}%
        </button>
        
        <button
          onClick={onZoomIn}
          className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 active:bg-gray-200 transition-colors text-gray-700 font-semibold"
          title="Zoom In"
        >
          +
        </button>
      </div>
      
      {/* Right - Minimap Toggle */}
      <div className="w-[100px] flex justify-end">
        <button
          onClick={onToggleMinimap}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            isMinimapOpen 
              ? 'bg-blue-50 text-blue-600 border border-blue-200' 
              : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
          }`}
          title={isMinimapOpen ? 'Hide Minimap' : 'Show Minimap'}
        >
          {isMinimapOpen ? 'Hide Map' : 'Show Map'}
        </button>
      </div>
    </div>
  );
};
