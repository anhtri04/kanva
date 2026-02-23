import React from 'react';
import { CanvasItem } from '../../types/canvas';
import { ServiceDefinition } from '../../data/services';

interface ServiceIconProps {
  item: CanvasItem;
  service: ServiceDefinition;
  isSelected: boolean;
  onSelect: () => void;
  onDragStart: (e: React.MouseEvent) => void;
  zoom: number;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  item,
  service,
  isSelected,
  onSelect,
  onDragStart,
  zoom,
}) => {
  return (
    <div
      className={`absolute cursor-move select-none transition-shadow ${
        isSelected ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'
      }`}
      style={{
        left: item.position.x * zoom,
        top: item.position.y * zoom,
        transform: `scale(${zoom})`,
        transformOrigin: 'top left',
      }}
      onMouseDown={(e) => {
        e.stopPropagation();
        onSelect();
        onDragStart(e);
      }}
    >
      <div className="flex flex-col items-center gap-1">
        <div className="w-36 h-36">
          <img
            src={service.isometricIconPath}
            alt={service.name}
            className="w-full h-full object-contain"
            draggable={false}
          />
        </div>
        <div className="text-xs text-gray-700 bg-white/80 px-2 py-0.5 rounded whitespace-nowrap">
          {item.config.name || service.name}
        </div>
      </div>
    </div>
  );
};
