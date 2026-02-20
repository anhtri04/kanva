export interface Position {
    x: number;
    y: number;
}
export interface Size {
    width: number;
    height: number;
}
export interface AWSService {
    id: string;
    name: string;
    type: string;
    category: string;
    icon?: string;
}
export interface DiagramNode {
    id: string;
    serviceId: string;
    position: Position;
    size: Size;
    properties: Record<string, any>;
}
export interface DiagramConnection {
    id: string;
    sourceId: string;
    targetId: string;
    type: 'default' | 'dependency' | 'network';
}
export interface Diagram {
    id: string;
    name: string;
    nodes: DiagramNode[];
    connections: DiagramConnection[];
    createdAt: Date;
    updatedAt: Date;
}
export interface TerraformConfig {
    provider: string;
    resources: TerraformResource[];
}
export interface TerraformResource {
    type: string;
    name: string;
    properties: Record<string, any>;
}
//# sourceMappingURL=types.d.ts.map