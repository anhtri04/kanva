import React from 'react';

interface BottomPanelProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  isMinimapOpen: boolean;
  onToggleMinimap: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

// Icon components
const UndoIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 7v6h6"/>
    <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>
  </svg>
);

const RedoIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 7v6h-6"/>
    <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/>
  </svg>
);

const ConnectionIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5" cy="12" r="3"/>
    <circle cx="19" cy="12" r="3"/>
    <line x1="8" y1="12" x2="16" y2="12"/>
  </svg>
);

const MapIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
    <line x1="9" y1="3" x2="9" y2="18"/>
    <line x1="15" y1="6" x2="15" y2="21"/>
  </svg>
);

const ExportIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const ImportIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const GenerateIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18"/>
    <path d="M3 12h18"/>
    <circle cx="12" cy="12" r="9"/>
  </svg>
);

const IconButton: React.FC<{
  onClick: () => void;
  title: string;
  disabled?: boolean;
  active?: boolean;
  children: React.ReactNode;
}> = ({ onClick, title, disabled = false, active = false, children }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`w-8 h-8 flex items-center justify-center rounded-md border transition-all duration-200 ${
      disabled
        ? 'border-gray-200 text-gray-300 cursor-not-allowed'
        : active
        ? 'bg-blue-50 text-blue-600 border-blue-200'
        : 'border-gray-300 text-gray-600 hover:bg-gray-100 hover:border-gray-400 active:bg-gray-200'
    }`}
    title={title}
  >
    {children}
  </button>
);

export const BottomPanel: React.FC<BottomPanelProps> = ({
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  isMinimapOpen,
  onToggleMinimap,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}) => {
  // Format zoom as percentage
  const zoomPercent = Math.round(zoom * 100);

  return (
    <div className="h-[50px] bg-white border border-gray-300 rounded-xl flex items-center justify-between px-4 shadow-sm">
      {/* Left - History Controls */}
      <div className="flex items-center gap-2">
        <IconButton
          onClick={onUndo}
          disabled={!canUndo}
          title={canUndo ? 'Undo (Ctrl+Z)' : 'Nothing to undo'}
        >
          <UndoIcon />
        </IconButton>
        <IconButton
          onClick={onRedo}
          disabled={!canRedo}
          title={canRedo ? 'Redo (Ctrl+Y)' : 'Nothing to redo'}
        >
          <RedoIcon />
        </IconButton>
      </div>

      {/* Center - Zoom Controls */}
      <div className="flex items-center gap-2">
        <IconButton onClick={onZoomOut} title="Zoom Out">
          <span className="text-lg font-semibold leading-none">−</span>
        </IconButton>

        <button
          onClick={onResetZoom}
          className="px-3 py-1.5 min-w-[56px] text-center text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          title="Reset Zoom (Ctrl+0)"
        >
          {zoomPercent}%
        </button>

        <IconButton onClick={onZoomIn} title="Zoom In">
          <span className="text-lg font-semibold leading-none">+</span>
        </IconButton>
      </div>

      {/* Right - Action Buttons */}
      <div className="flex items-center gap-2">
        <IconButton onClick={() => {}} title="Connection Mode (Coming Soon)">
          <ConnectionIcon />
        </IconButton>

        <IconButton
          onClick={onToggleMinimap}
          active={isMinimapOpen}
          title={isMinimapOpen ? 'Hide Minimap' : 'Show Minimap'}
        >
          <MapIcon />
        </IconButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <IconButton onClick={() => {}} title="Export Diagram (Coming Soon)">
          <ExportIcon />
        </IconButton>

        <IconButton onClick={() => {}} title="Import Diagram (Coming Soon)">
          <ImportIcon />
        </IconButton>

        <IconButton onClick={() => {}} title="Generate Diagram (Coming Soon)">
          <GenerateIcon />
        </IconButton>
      </div>
    </div>
  );
};
