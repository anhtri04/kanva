import { Diagram } from '../shared/types';

declare global {
  interface Window {
    electronAPI: {
      generateTerraform: (diagramData: Diagram) => Promise<string>;
    };
  }
}

export {};
