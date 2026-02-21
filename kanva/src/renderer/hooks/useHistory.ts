import { useState, useCallback, useRef } from 'react';
import { Action, ActionWithMeta } from '../actions/types';
import { getInverseAction } from '../actions/inverses';

const MAX_HISTORY_SIZE = 50;

export interface HistoryAPI {
  history: ActionWithMeta[];
  currentIndex: number;
  canUndo: boolean;
  canRedo: boolean;
  pushAction: (action: Action, description: string) => void;
  undo: () => Action | null;
  redo: () => Action | null;
  peekUndo: () => ActionWithMeta | null;
  peekRedo: () => ActionWithMeta | null;
  clear: () => void;
}

export const useHistory = (): HistoryAPI => {
  const [history, setHistory] = useState<ActionWithMeta[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const historyRef = useRef(history);
  const currentIndexRef = useRef(currentIndex);

  historyRef.current = history;
  currentIndexRef.current = currentIndex;

  const canUndo = currentIndex >= 0;
  const canRedo = currentIndex < history.length - 1;

  const pushAction = useCallback((action: Action, description: string) => {
    const newActionWithMeta: ActionWithMeta = {
      action,
      timestamp: Date.now(),
      description,
    };

    setHistory(prev => {
      const newHistory = prev.slice(0, currentIndexRef.current + 1);
      newHistory.push(newActionWithMeta);

      if (newHistory.length > MAX_HISTORY_SIZE) {
        newHistory.shift();
      }

      return newHistory;
    });

    setCurrentIndex(prev => {
      const newIndex = prev + 1;
      return newIndex >= MAX_HISTORY_SIZE ? MAX_HISTORY_SIZE - 1 : newIndex;
    });
  }, []);

  const undo = useCallback((): Action | null => {
    if (currentIndexRef.current < 0) return null;

    const actionWithMeta = historyRef.current[currentIndexRef.current];
    setCurrentIndex(prev => prev - 1);

    return getInverseAction(actionWithMeta.action);
  }, []);

  const redo = useCallback((): Action | null => {
    if (currentIndexRef.current >= historyRef.current.length - 1) return null;

    const nextIndex = currentIndexRef.current + 1;
    const actionWithMeta = historyRef.current[nextIndex];
    setCurrentIndex(nextIndex);

    return actionWithMeta.action;
  }, []);

  const peekUndo = useCallback((): ActionWithMeta | null => {
    if (currentIndex < 0) return null;
    return history[currentIndex];
  }, [history, currentIndex]);

  const peekRedo = useCallback((): ActionWithMeta | null => {
    if (currentIndex >= history.length - 1) return null;
    return history[currentIndex + 1];
  }, [history, currentIndex]);

  const clear = useCallback(() => {
    setHistory([]);
    setCurrentIndex(-1);
  }, []);

  return {
    history,
    currentIndex,
    canUndo,
    canRedo,
    pushAction,
    undo,
    redo,
    peekUndo,
    peekRedo,
    clear,
  };
};
