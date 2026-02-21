import {
  Action,
  AddServiceAction,
  DeleteServiceAction,
  MoveServiceAction,
  ResizeServiceAction,
  UpdateConfigAction,
} from './types';

/**
 * Returns the inverse action that undoes the given action.
 * Used for implementing undo functionality.
 */
export const getInverseAction = (action: Action): Action => {
  switch (action.type) {
    case 'ADD_SERVICE':
      return {
        type: 'DELETE_SERVICE',
        items: [action.item],
      } satisfies DeleteServiceAction;

    case 'DELETE_SERVICE':
      return {
        type: 'ADD_SERVICE',
        item: action.items[0],
      } satisfies AddServiceAction;

    case 'MOVE_SERVICE':
      return {
        type: 'MOVE_SERVICE',
        itemId: action.itemId,
        from: action.to,
        to: action.from,
      } satisfies MoveServiceAction;

    case 'RESIZE_SERVICE':
      return {
        type: 'RESIZE_SERVICE',
        itemId: action.itemId,
        from: action.to,
        to: action.from,
      } satisfies ResizeServiceAction;

    case 'UPDATE_CONFIG':
      return {
        type: 'UPDATE_CONFIG',
        itemId: action.itemId,
        key: action.key,
        oldValue: action.newValue,
        newValue: action.oldValue,
      } satisfies UpdateConfigAction;

    default:
      const exhaustiveCheck: never = action;
      throw new Error(`Unknown action type: ${exhaustiveCheck}`);
  }
};
