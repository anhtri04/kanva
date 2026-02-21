import { CanvasItem, Position, Size } from '../types/canvas';

// Core action types
export type ActionType =
  | 'ADD_SERVICE'
  | 'DELETE_SERVICE'
  | 'MOVE_SERVICE'
  | 'RESIZE_SERVICE'
  | 'UPDATE_CONFIG';

// Individual action interfaces
export interface AddServiceAction {
  type: 'ADD_SERVICE';
  item: CanvasItem;
}

export interface DeleteServiceAction {
  type: 'DELETE_SERVICE';
  items: CanvasItem[];
}

export interface MoveServiceAction {
  type: 'MOVE_SERVICE';
  itemId: string;
  from: Position;
  to: Position;
}

export interface ResizeServiceAction {
  type: 'RESIZE_SERVICE';
  itemId: string;
  from: Size;
  to: Size;
}

export interface UpdateConfigAction {
  type: 'UPDATE_CONFIG';
  itemId: string;
  key: string;
  oldValue: unknown;
  newValue: unknown;
}

// Union type of all actions
export type Action =
  | AddServiceAction
  | DeleteServiceAction
  | MoveServiceAction
  | ResizeServiceAction
  | UpdateConfigAction;

// Action with metadata for UI display
export interface ActionWithMeta {
  action: Action;
  timestamp: number;
  description: string;
}
