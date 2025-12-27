import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { ThinkingMap, Node, Edge } from '../types/thinkingMap';
import { dataService } from '../services/dataService';

interface ThinkingMapContextType {
  thinkingMap: ThinkingMap | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  updateNode: (node: Node) => void;
  deleteNode: (nodeId: string) => void;
  createNode: (node: Node) => void;
  updateEdge: (edge: Edge) => void;
  deleteEdge: (edgeId: string) => void;
  createEdge: (edge: Edge) => void;
  exportToJSON: () => string;
}

const ThinkingMapContext = createContext<ThinkingMapContextType | undefined>(undefined);

export const ThinkingMapProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [thinkingMap, setThinkingMap] = useState<ThinkingMap | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await dataService.loadInitialData();
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/7ac61d14-44b5-4a72-8e0b-43702c4db0f8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThinkingMapContext.tsx:32',message:'Data loaded successfully',data:{nodesCount:data?.nodes?.length,edgesCount:data?.edges?.length,eventsCount:data?.events?.length,hasMeta:!!data?.meta},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
      // #endregion
      setThinkingMap(data);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load thinking map';
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/7ac61d14-44b5-4a72-8e0b-43702c4db0f8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThinkingMapContext.tsx:36',message:'Data load error',data:{error:errorMsg},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
      // #endregion
      setError(errorMsg);
      console.error('Error loading thinking map:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const refresh = useCallback(async () => {
    await loadData();
  }, [loadData]);

  const updateNode = useCallback((node: Node) => {
    try {
      dataService.updateNode(node);
      const updated = dataService.getThinkingMap();
      if (updated) {
        setThinkingMap(updated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update node');
    }
  }, []);

  const deleteNode = useCallback((nodeId: string) => {
    try {
      dataService.deleteNode(nodeId);
      const updated = dataService.getThinkingMap();
      if (updated) {
        setThinkingMap(updated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete node');
    }
  }, []);

  const createNode = useCallback((node: Node) => {
    try {
      dataService.createNode(node);
      const updated = dataService.getThinkingMap();
      if (updated) {
        setThinkingMap(updated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create node');
    }
  }, []);

  const updateEdge = useCallback((edge: Edge) => {
    try {
      dataService.updateEdge(edge);
      const updated = dataService.getThinkingMap();
      if (updated) {
        setThinkingMap(updated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update edge');
    }
  }, []);

  const deleteEdge = useCallback((edgeId: string) => {
    try {
      dataService.deleteEdge(edgeId);
      const updated = dataService.getThinkingMap();
      if (updated) {
        setThinkingMap(updated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete edge');
    }
  }, []);

  const createEdge = useCallback((edge: Edge) => {
    try {
      dataService.createEdge(edge);
      const updated = dataService.getThinkingMap();
      if (updated) {
        setThinkingMap(updated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create edge');
    }
  }, []);

  const exportToJSON = useCallback(() => {
    try {
      return dataService.exportToJSON();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export');
      return '';
    }
  }, []);

  const value: ThinkingMapContextType = {
    thinkingMap,
    isLoading,
    error,
    refresh,
    updateNode,
    deleteNode,
    createNode,
    updateEdge,
    deleteEdge,
    createEdge,
    exportToJSON,
  };

  return (
    <ThinkingMapContext.Provider value={value}>
      {children}
    </ThinkingMapContext.Provider>
  );
};

export const useThinkingMap = () => {
  const context = useContext(ThinkingMapContext);
  if (context === undefined) {
    throw new Error('useThinkingMap must be used within a ThinkingMapProvider');
  }
  return context;
};

