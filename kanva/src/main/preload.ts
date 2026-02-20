import { contextBridge, ipcRenderer } from 'electron';
import { Diagram } from '../shared/types';

// Expose protected APIs to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  generateTerraform: (diagramData: Diagram) => 
    ipcRenderer.invoke('generate-terraform', diagramData),
});
