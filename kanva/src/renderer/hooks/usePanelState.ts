import { useState, useCallback } from 'react';

interface PanelState {
  leftOpen: boolean;
  rightOpen: boolean;
}

export const usePanelState = () => {
  const [panels, setPanels] = useState<PanelState>({
    leftOpen: true,
    rightOpen: true,
  });

  const toggleLeft = useCallback(() => {
    setPanels(prev => ({ ...prev, leftOpen: !prev.leftOpen }));
  }, []);

  const toggleRight = useCallback(() => {
    setPanels(prev => ({ ...prev, rightOpen: !prev.rightOpen }));
  }, []);

  const openLeft = useCallback(() => {
    setPanels(prev => ({ ...prev, leftOpen: true }));
  }, []);

  const openRight = useCallback(() => {
    setPanels(prev => ({ ...prev, rightOpen: true }));
  }, []);

  return {
    leftOpen: panels.leftOpen,
    rightOpen: panels.rightOpen,
    toggleLeft,
    toggleRight,
    openLeft,
    openRight,
  };
};
