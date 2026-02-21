import React from 'react';
import { ServiceDefinition } from '../../data/services';

interface ServiceItemProps {
  service: ServiceDefinition;
}

export const ServiceItem: React.FC<ServiceItemProps> = ({ service }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('application/json', JSON.stringify(service));
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div
      className="flex items-center gap-3 p-2 rounded cursor-move hover:bg-gray-100 transition-colors select-none"
      draggable
      onDragStart={handleDragStart}
      title={service.description}
    >
      <div className="w-10 h-10 flex-shrink-0">
        <img
          src={service.iconPath}
          alt={service.name}
          className="w-full h-full object-contain"
          draggable={false}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-gray-800 truncate">
          {service.name}
        </div>
        <div className="text-xs text-gray-500 truncate">
          {service.type === 'container' ? 'Container' : 'Service'}
        </div>
      </div>
    </div>
  );
};
