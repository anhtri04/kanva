export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface CanvasItem {
  id: string;
  serviceId: string;
  position: Position;
  size?: Size;
  parentId?: string;
  config: Record<string, any>;
}

export interface CanvasState {
  items: CanvasItem[];
  selectedId: string | null;
}
