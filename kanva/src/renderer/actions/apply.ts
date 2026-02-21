import {
  Action,
  AddServiceAction,
  DeleteServiceAction,
  MoveServiceAction,
  ResizeServiceAction,
  UpdateConfigAction,
} from './types';

// Interface for direct state manipulation (without history tracking)
export interface DirectCanvasState {
  addItemDirect: (item: import('../types/canvas').CanvasItem) => void;
  removeItemDirect: (id: string) => void;
  updateItemPositionDirect: (id: string, position: import('../types/canvas').Position) => void;
  updateItemSizeDirect: (id: string, size: import('../types/canvas').Size) => void;
  updateItemConfigDirect: (id: string, config: Record<string, unknown>) => void;
}

/**
 * Applies an action to the canvas state.
 * This is called when executing actions or redoing them.
 * Uses direct methods to avoid triggering history tracking.
 */
export const applyAction = (action: Action, canvasState: DirectCanvasState): void => {
  switch (action.type) {
    case 'ADD_SERVICE': {
      const { item } = action as AddServiceAction;
      canvasState.addItemDirect(item);
      break;
    }

    case 'DELETE_SERVICE': {
      const { items } = action as DeleteServiceAction;
      items.forEach(item => {
        canvasState.removeItemDirect(item.id);
      });
      break;
    }

    case 'MOVE_SERVICE': {
      const { itemId, to } = action as MoveServiceAction;
      canvasState.updateItemPositionDirect(itemId, to);
      break;
    }

    case 'RESIZE_SERVICE': {
      const { itemId, to } = action as ResizeServiceAction;
      canvasState.updateItemSizeDirect(itemId, to);
      break;
    }

    case 'UPDATE_CONFIG': {
      const { itemId, key, newValue } = action as UpdateConfigAction;
      canvasState.updateItemConfigDirect(itemId, { [key]: newValue });
      break;
    }

    default:
      const exhaustiveCheck: never = action;
      throw new Error(`Unknown action type: ${exhaustiveCheck}`);
  }
};
