import { useState, useCallback } from 'react';
import { CanvasItem, Position, Size } from '../types/canvas';
import { ServiceDefinition } from '../data/services';

export interface CanvasState {
  items: CanvasItem[];
  selectedId: string | null;
  addItem: (service: ServiceDefinition, position: Position, parentId?: string) => string;
  removeItem: (id: string) => void;
  updateItemPosition: (id: string, position: Position) => void;
  updateItemSize: (id: string, size: Size) => void;
  updateItemConfig: (id: string, config: Record<string, any>) => void;
  selectItem: (id: string | null) => void;
  getItemById: (id: string) => CanvasItem | undefined;
  getChildItems: (parentId: string) => CanvasItem[];
}

export const useCanvasState = (): CanvasState => {
  const [items, setItems] = useState<CanvasItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const addItem = useCallback((service: ServiceDefinition, position: Position, parentId?: string) => {
    const newItem: CanvasItem = {
      id: `${service.id}-${Date.now()}`,
      serviceId: service.id,
      position,
      parentId,
      config: { ...service.defaultConfig },
      ...(service.type === 'container' && {
        size: {
          width: service.defaultWidth || 200,
          height: service.defaultHeight || 150,
        },
      }),
    };

    setItems(prev => [...prev, newItem]);
    setSelectedId(newItem.id);
    return newItem.id;
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => {
      const itemsToRemove = new Set<string>();
      const collectChildren = (parentId: string) => {
        prev.forEach(item => {
          if (item.parentId === parentId) {
            itemsToRemove.add(item.id);
            collectChildren(item.id);
          }
        });
      };
      
      itemsToRemove.add(id);
      collectChildren(id);
      
      return prev.filter(item => !itemsToRemove.has(item.id));
    });
    
    setSelectedId(prev => (prev === id ? null : prev));
  }, []);

  const updateItemPosition = useCallback((id: string, position: Position) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, position } : item))
    );
  }, []);

  const updateItemSize = useCallback((id: string, size: Size) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, size } : item))
    );
  }, []);

  const updateItemConfig = useCallback((id: string, config: Record<string, any>) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, config: { ...item.config, ...config } } : item
      )
    );
  }, []);

  const selectItem = useCallback((id: string | null) => {
    setSelectedId(id);
  }, []);

  const getItemById = useCallback(
    (id: string) => items.find(item => item.id === id),
    [items]
  );

  const getChildItems = useCallback(
    (parentId: string) => items.filter(item => item.parentId === parentId),
    [items]
  );

  return {
    items,
    selectedId,
    addItem,
    removeItem,
    updateItemPosition,
    updateItemSize,
    updateItemConfig,
    selectItem,
    getItemById,
    getChildItems,
  };
};
