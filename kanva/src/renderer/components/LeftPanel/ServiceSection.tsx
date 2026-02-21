import React, { useState } from 'react';
import { ServiceCategory, getServicesByCategory } from '../../data/services';
import { ServiceItem } from './ServiceItem';

interface ServiceSectionProps {
  category: ServiceCategory;
  searchQuery: string;
}

export const ServiceSection: React.FC<ServiceSectionProps> = ({ category, searchQuery }) => {
  const [isOpen, setIsOpen] = useState(true);
  
  const services = getServicesByCategory(category);
  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredServices.length === 0) {
    return null;
  }

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <div 
        className="flex items-center justify-between px-4 py-3 cursor-pointer select-none hover:bg-gray-50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm font-medium text-gray-700">{category}</span>
        <span className={`text-xs text-gray-500 transition-transform duration-200 ${!isOpen ? '-rotate-90' : ''}`}>
          ▼
        </span>
      </div>
      {isOpen && (
        <div className="px-2 pb-2">
          {filteredServices.map(service => (
            <ServiceItem key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
};
