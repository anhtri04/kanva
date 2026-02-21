import React from 'react';
import { CanvasItem } from '../../types/canvas';
import { ServiceDefinition } from '../../data/services';

interface ServiceIconProps {
  item: CanvasItem;
  service: ServiceDefinition;
  isSelected: boolean;
  onSelect: () => void;
  onDragStart: (e: React.MouseEvent) => void;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  item,
  service,
  isSelected,
  onSelect,
  onDragStart,
}) => {
  return (
    <div
      className={`absolute cursor-move select-none transition-shadow ${
        isSelected ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'
      }`}
      style={{
        left: item.position.x,
        top: item.position.y,
      }}
      onMouseDown={(e) => {
        e.stopPropagation();
        onSelect();
        onDragStart(e);
      }}
    >
      <div className="flex flex-col items-center gap-1">
        <div className="w-16 h-16">
          <img
            src={service.iconPath}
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
