import React from 'react';
import { CanvasItem } from '../../types/canvas';
import { getServiceById } from '../../data/services';
import { ServiceIcon } from './ServiceIcon';
import { ContainerBox } from './ContainerBox';
import { Action } from '../../actions/types';

interface CanvasServiceProps {
  item: CanvasItem;
  isSelected: boolean;
  onSelect: () => void;
  onDragStart: (e: React.MouseEvent) => void;
  onResize: (width: number, height: number) => void;
  pushAction: (action: Action, description: string) => void;
  children?: React.ReactNode;
}

export const CanvasService: React.FC<CanvasServiceProps> = ({
  item,
  isSelected,
  onSelect,
  onDragStart,
  onResize,
  pushAction,
  children,
}) => {
  const service = getServiceById(item.serviceId);

  if (!service) {
    return null;
  }

  if (service.type === 'container') {
    return (
      <ContainerBox
        item={item}
        service={service}
        isSelected={isSelected}
        onSelect={onSelect}
        onDragStart={onDragStart}
        onResize={onResize}
        pushAction={pushAction}
      >
        {children}
      </ContainerBox>
    );
  }

  return (
    <ServiceIcon
      item={item}
      service={service}
      isSelected={isSelected}
      onSelect={onSelect}
      onDragStart={onDragStart}
    />
  );
};
