import React from 'react';
import { CanvasItem } from '../../types/canvas';
import { getServiceById } from '../../data/services';

interface RightPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
  selectedItem: CanvasItem | null;
  onUpdateConfig: (id: string, config: Record<string, any>) => void;
  onDeleteItem: (id: string) => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({ 
  isOpen, 
  onToggle, 
  onOpen,
  selectedItem,
  onUpdateConfig,
  onDeleteItem,
}) => {
  if (!isOpen) {
    return (
      <div
        className="h-full bg-white border border-gray-300 rounded-xl flex flex-col transition-all duration-300 ease-in-out overflow-hidden w-10 cursor-pointer hover:bg-gray-50 shadow-sm"
        onClick={onOpen}
      >
        <div className="w-full h-full flex items-center justify-center [writing-mode:vertical-rl] [text-orientation:mixed] text-xs font-medium text-gray-600 select-none rotate-180">
          Config
        </div>
      </div>
    );
  }

  const service = selectedItem ? getServiceById(selectedItem.serviceId) : null;

  return (
    <div className="h-full bg-white border border-gray-300 rounded-xl flex flex-col transition-all duration-300 ease-in-out overflow-hidden w-[300px] shadow-sm">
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
        {!selectedItem ? (
          <div className="text-gray-500 text-sm text-center mt-10">
            Select a service to configure
          </div>
        ) : !service ? (
          <div className="text-red-500 text-sm text-center mt-10">
            Unknown service type
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
              <div className="w-10 h-10">
                <img
                  src={service.iconPath}
                  alt={service.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-medium text-gray-800">{service.name}</div>
                <div className="text-xs text-gray-500">{service.category}</div>
              </div>
            </div>

            {/* Config fields */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm outline-none focus:border-blue-500"
                  value={selectedItem.config.name || ''}
                  onChange={(e) => onUpdateConfig(selectedItem.id, { name: e.target.value })}
                />
              </div>

              {/* Position info (read-only) */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    X Position
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm bg-gray-50"
                    value={Math.round(selectedItem.position.x)}
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Y Position
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border color-gray-300 rounded text-sm bg-gray-50"
                    value={Math.round(selectedItem.position.y)}
                    readOnly
                  />
                </div>
              </div>

              {/* Size info for containers */}
              {selectedItem.size && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Width
                    </label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm bg-gray-50"
                      value={Math.round(selectedItem.size.width)}
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Height
                    </label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm bg-gray-50"
                      value={Math.round(selectedItem.size.height)}
                      readOnly
                    />
                  </div>
                </div>
              )}

              {/* Additional config fields placeholder */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 mb-4">
                  Additional configuration options will be available in future updates.
                </div>
                <button
                  onClick={() => selectedItem && onDeleteItem(selectedItem.id)}
                  className="w-full px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded text-sm font-medium hover:bg-red-100 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
