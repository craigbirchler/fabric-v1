import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useThinkingMap } from '../../context/ThinkingMapContext';
import { Filters } from '../shared/Filters';
import type { Node, NodeType, NodeStatus } from '../../types/thinkingMap';
import { Plus, Search } from 'lucide-react';
import { NodeCard } from '../dashboard/NodeCard';

export const NodeList = () => {
  const { thinkingMap, isLoading } = useThinkingMap();
  const [selectedType, setSelectedType] = useState<NodeType | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<NodeStatus | 'all'>('all');
  const [selectedTag, setSelectedTag] = useState<string | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNodes = useMemo(() => {
    if (!thinkingMap) return [];

    let filtered: Node[] = thinkingMap.nodes;

    // Type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter((node) => node.type === selectedType);
    }

    // Status filter
    if (selectedStatus !== 'all') {
      filtered = filtered.filter((node) => node.status === selectedStatus);
    }

    // Tag filter
    if (selectedTag !== 'all') {
      filtered = filtered.filter((node) => node.tags.includes(selectedTag));
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (node) =>
          node.title.toLowerCase().includes(query) ||
          node.id.toLowerCase().includes(query) ||
          node.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [thinkingMap, selectedType, selectedStatus, selectedTag, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading nodes...</div>
      </div>
    );
  }

  if (!thinkingMap) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">No data available</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Nodes</h1>
          <p className="text-gray-600 mt-1">
            {filteredNodes.length} of {thinkingMap.nodes.length} nodes
          </p>
        </div>
        <Link
          to="/nodes/new"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          New Node
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search nodes by title, ID, or tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Filters */}
      <Filters
        nodes={thinkingMap.nodes}
        selectedType={selectedType}
        selectedStatus={selectedStatus}
        selectedTag={selectedTag}
        onTypeChange={setSelectedType}
        onStatusChange={setSelectedStatus}
        onTagChange={setSelectedTag}
      />

      {/* Node Grid */}
      {filteredNodes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNodes.map((node) => (
            <NodeCard key={node.id} node={node} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500">No nodes found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

