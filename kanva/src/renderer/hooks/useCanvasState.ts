import { useState, useCallback, useRef } from 'react';
import { CanvasItem, Position, Size } from '../types/canvas';
import { ServiceDefinition } from '../data/services';
import { useHistory } from './useHistory';
import { Action, AddServiceAction, DeleteServiceAction, MoveServiceAction, ResizeServiceAction, UpdateConfigAction, ActionWithMeta } from '../actions/types';
import { applyAction } from '../actions/apply';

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
  
  // History control
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
  peekUndo: () => ActionWithMeta | null;
  peekRedo: () => ActionWithMeta | null;
  
  // Direct methods (for undo/redo)
  addItemDirect: (item: CanvasItem) => void;
  removeItemDirect: (id: string) => void;
  updateItemPositionDirect: (id: string, position: Position) => void;
  updateItemSizeDirect: (id: string, size: Size) => void;
  updateItemConfigDirect: (id: string, config: Record<string, any>) => void;
}

export const useCanvasState = (): CanvasState => {
  const [items, setItems] = useState<CanvasItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const history = useHistory();
  
  // Refs for tracking drag/resize start positions
  const dragStartRef = useRef<{ id: string; position: Position } | null>(null);
  const resizeStartRef = useRef<{ id: string; size: Size } | null>(null);

  // Direct manipulation methods (used by undo/redo)
  const addItemDirect = useCallback((item: CanvasItem) => {
    setItems(prev => [...prev, item]);
  }, []);

  const removeItemDirect = useCallback((id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
    }
  }, [selectedId]);

  const updateItemPositionDirect = useCallback((id: string, position: Position) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, position } : item))
    );
  }, []);

  const updateItemSizeDirect = useCallback((id: string, size: Size) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, size } : item))
    );
  }, []);

  const updateItemConfigDirect = useCallback((id: string, config: Record<string, any>) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, config: { ...item.config, ...config } } : item
      )
    );
  }, []);

  // Tracked methods (with history)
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

    history.pushAction(
      { type: 'ADD_SERVICE', item: newItem },
      `Add ${service.name}`
    );

    setItems(prev => [...prev, newItem]);
    setSelectedId(newItem.id);
    return newItem.id;
  }, [history]);

  const removeItem = useCallback((id: string) => {
    const item = items.find(i => i.id === id);
    if (!item) return;

    // Collect all items to delete (including children)
    const itemsToDelete: CanvasItem[] = [item];
    const collectChildren = (parentId: string) => {
      items.forEach(i => {
        if (i.parentId === parentId) {
          itemsToDelete.push(i);
          collectChildren(i.id);
        }
      });
    };
    collectChildren(id);

    history.pushAction(
      { type: 'DELETE_SERVICE', items: itemsToDelete },
      `Delete ${itemsToDelete.length > 1 ? `${itemsToDelete.length} items` : item.config.name || 'item'}`
    );

    setItems(prev => prev.filter(i => !itemsToDelete.some(toDelete => toDelete.id === i.id)));
    if (selectedId === id) {
      setSelectedId(null);
    }
  }, [items, selectedId, history]);

  // Track drag start
  const startDrag = useCallback((id: string) => {
    const item = items.find(i => i.id === id);
    if (item) {
      dragStartRef.current = { id, position: { ...item.position } };
    }
  }, [items]);

  // Track resize start
  const startResize = useCallback((id: string) => {
    const item = items.find(i => i.id === id);
    if (item && item.size) {
      resizeStartRef.current = { id, size: { ...item.size } };
    }
  }, [items]);

  const updateItemPosition = useCallback((id: string, position: Position) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, position } : item))
    );
  }, []);

  const endDrag = useCallback((id: string) => {
    if (!dragStartRef.current || dragStartRef.current.id !== id) return;

    const item = items.find(i => i.id === id);
    if (item) {
      const hasMoved =
        item.position.x !== dragStartRef.current.position.x ||
        item.position.y !== dragStartRef.current.position.y;

      if (hasMoved) {
        history.pushAction(
          {
            type: 'MOVE_SERVICE',
            itemId: id,
            from: dragStartRef.current.position,
            to: { ...item.position },
          },
          `Move ${item.config.name || 'item'}`
        );
      }
    }

    dragStartRef.current = null;
  }, [items, history]);

  const updateItemSize = useCallback((id: string, size: Size) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, size } : item))
    );
  }, []);

  const endResize = useCallback((id: string) => {
    if (!resizeStartRef.current || resizeStartRef.current.id !== id) return;

    const item = items.find(i => i.id === id);
    if (item && item.size) {
      const hasResized =
        item.size.width !== resizeStartRef.current.size.width ||
        item.size.height !== resizeStartRef.current.size.height;

      if (hasResized) {
        history.pushAction(
          {
            type: 'RESIZE_SERVICE',
            itemId: id,
            from: resizeStartRef.current.size,
            to: { ...item.size },
          },
          `Resize ${item.config.name || 'item'}`
        );
      }
    }

    resizeStartRef.current = null;
  }, [items, history]);

  const updateItemConfig = useCallback((id: string, config: Record<string, any>) => {
    const item = items.find(i => i.id === id);
    if (!item) return;

    // Track each changed key
    Object.entries(config).forEach(([key, newValue]) => {
      const oldValue = item.config[key];
      if (oldValue !== newValue) {
        history.pushAction(
          {
            type: 'UPDATE_CONFIG',
            itemId: id,
            key,
            oldValue,
            newValue,
          },
          `Update ${key}`
        );
      }
    });

    setItems(prev =>
      prev.map(i =>
        i.id === id ? { ...i, config: { ...i.config, ...config } } : i
      )
    );
  }, [items, history]);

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

  // History control methods
  const undo = useCallback(() => {
    const inverseAction = history.undo();
    if (inverseAction) {
      applyAction(inverseAction, {
        addItemDirect,
        removeItemDirect,
        updateItemPositionDirect,
        updateItemSizeDirect,
        updateItemConfigDirect,
      });
    }
  }, [history, addItemDirect, removeItemDirect, updateItemPositionDirect, updateItemSizeDirect, updateItemConfigDirect]);

  const redo = useCallback(() => {
    const action = history.redo();
    if (action) {
      applyAction(action, {
        addItemDirect,
        removeItemDirect,
        updateItemPositionDirect,
        updateItemSizeDirect,
        updateItemConfigDirect,
      });
    }
  }, [history, addItemDirect, removeItemDirect, updateItemPositionDirect, updateItemSizeDirect, updateItemConfigDirect]);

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
    canUndo: history.canUndo,
    canRedo: history.canRedo,
    undo,
    redo,
    peekUndo: history.peekUndo,
    peekRedo: history.peekRedo,
    addItemDirect,
    removeItemDirect,
    updateItemPositionDirect,
    updateItemSizeDirect,
    updateItemConfigDirect,
  };
};
