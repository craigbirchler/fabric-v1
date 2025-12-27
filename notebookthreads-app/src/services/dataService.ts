import type { ThinkingMap, Node, Edge } from '../types/thinkingMap';

const STORAGE_KEY = 'notebookthreads-thinking-map';
const INITIAL_JSON_PATH = '/thinking-map.json';

export interface DataService {
  loadInitialData: () => Promise<ThinkingMap>;
  getThinkingMap: () => ThinkingMap | null;
  saveThinkingMap: (data: ThinkingMap) => void;
  updateNode: (node: Node) => void;
  deleteNode: (nodeId: string) => void;
  createNode: (node: Node) => void;
  updateEdge: (edge: Edge) => void;
  deleteEdge: (edgeId: string) => void;
  createEdge: (edge: Edge) => void;
  exportToJSON: () => string;
}

class LocalStorageDataService implements DataService {
  private data: ThinkingMap | null = null;

  async loadInitialData(): Promise<ThinkingMap> {
    try {
      // Check if we have data in localStorage first
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.data = JSON.parse(stored);
        return this.data!;
      }

      // Otherwise, load from initial JSON file
      const response = await fetch(INITIAL_JSON_PATH);
      if (!response.ok) {
        throw new Error(`Failed to load initial data: ${response.statusText}`);
      }
      const jsonData = await response.json();
      this.data = jsonData as ThinkingMap;
      
      // Store in localStorage for future use
      this.saveThinkingMap(this.data);
      
      return this.data;
    } catch (error) {
      console.error('Error loading initial data:', error);
      throw error;
    }
  }

  getThinkingMap(): ThinkingMap | null {
    if (this.data) {
      return this.data;
    }
    
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      this.data = JSON.parse(stored);
      return this.data;
    }
    
    return null;
  }

  saveThinkingMap(data: ThinkingMap): void {
    this.data = data;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  updateNode(node: Node): void {
    const data = this.getThinkingMap();
    if (!data) {
      throw new Error('No thinking map data loaded');
    }

    const index = data.nodes.findIndex(n => n.id === node.id);
    if (index === -1) {
      throw new Error(`Node ${node.id} not found`);
    }

    data.nodes[index] = node;
    this.saveThinkingMap(data);
  }

  deleteNode(nodeId: string): void {
    const data = this.getThinkingMap();
    if (!data) {
      throw new Error('No thinking map data loaded');
    }

    // Remove the node
    data.nodes = data.nodes.filter(n => n.id !== nodeId);
    
    // Remove any edges connected to this node
    data.edges = data.edges.filter(e => e.from !== nodeId && e.to !== nodeId);
    
    this.saveThinkingMap(data);
  }

  createNode(node: Node): void {
    const data = this.getThinkingMap();
    if (!data) {
      throw new Error('No thinking map data loaded');
    }

    // Check if node already exists
    if (data.nodes.find(n => n.id === node.id)) {
      throw new Error(`Node ${node.id} already exists`);
    }

    data.nodes.push(node);
    this.saveThinkingMap(data);
  }

  updateEdge(edge: Edge): void {
    const data = this.getThinkingMap();
    if (!data) {
      throw new Error('No thinking map data loaded');
    }

    const index = data.edges.findIndex(e => e.id === edge.id);
    if (index === -1) {
      throw new Error(`Edge ${edge.id} not found`);
    }

    // Update timestamp
    const updatedEdge = {
      ...edge,
      updated_at: new Date().toISOString(),
    };

    data.edges[index] = updatedEdge;
    this.saveThinkingMap(data);
  }

  deleteEdge(edgeId: string): void {
    const data = this.getThinkingMap();
    if (!data) {
      throw new Error('No thinking map data loaded');
    }

    data.edges = data.edges.filter(e => e.id !== edgeId);
    this.saveThinkingMap(data);
  }

  createEdge(edge: Edge): void {
    const data = this.getThinkingMap();
    if (!data) {
      throw new Error('No thinking map data loaded');
    }

    // Check if edge already exists
    if (data.edges.find(e => e.id === edge.id)) {
      throw new Error(`Edge ${edge.id} already exists`);
    }

    const newEdge: Edge = {
      ...edge,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    data.edges.push(newEdge);
    this.saveThinkingMap(data);
  }

  exportToJSON(): string {
    const data = this.getThinkingMap();
    if (!data) {
      throw new Error('No thinking map data loaded');
    }
    return JSON.stringify(data, null, 2);
  }
}

export const dataService: DataService = new LocalStorageDataService();

