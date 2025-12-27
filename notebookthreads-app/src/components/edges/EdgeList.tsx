import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useThinkingMap } from '../../context/ThinkingMapContext';
import type { Edge, EdgeRelation, ValidationStatus } from '../../types/thinkingMap';
import { Search, ArrowRight } from 'lucide-react';

export const EdgeList = () => {
  const { thinkingMap, isLoading } = useThinkingMap();
  const [selectedRelation, setSelectedRelation] = useState<EdgeRelation | 'all'>('all');
  const [selectedValidation, setSelectedValidation] = useState<ValidationStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allRelations: (EdgeRelation | 'all')[] = [
    'all',
    'evidenced_by',
    'informs',
    'visualizes',
    'constrained_by',
    'references',
    'about',
    'uses',
    'supports',
  ];

  const filteredEdges = useMemo(() => {
    if (!thinkingMap) return [];

    let filtered: Edge[] = thinkingMap.edges;

    // Relation filter
    if (selectedRelation !== 'all') {
      filtered = filtered.filter((edge) => edge.rel === selectedRelation);
    }

    // Validation filter
    if (selectedValidation !== 'all') {
      if (selectedValidation === null) {
        filtered = filtered.filter((edge) => !edge.validation_status || edge.validation_status === 'pending');
      } else {
        filtered = filtered.filter((edge) => edge.validation_status === selectedValidation);
      }
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((edge) => {
        const fromNode = thinkingMap.nodes.find((n) => n.id === edge.from);
        const toNode = thinkingMap.nodes.find((n) => n.id === edge.to);
        return (
          edge.id.toLowerCase().includes(query) ||
          edge.rel.toLowerCase().includes(query) ||
          fromNode?.title.toLowerCase().includes(query) ||
          toNode?.title.toLowerCase().includes(query) ||
          edge.rationale?.toLowerCase().includes(query)
        );
      });
    }

    return filtered;
  }, [thinkingMap, selectedRelation, selectedValidation, searchQuery]);

  const getNodeTitle = (nodeId: string) => {
    return thinkingMap?.nodes.find((n) => n.id === nodeId)?.title || nodeId;
  };

  const getValidationBadge = (edge: Edge) => {
    if (!edge.validation_status || edge.validation_status === 'pending') {
      return (
        <span className="px-2 py-1 text-xs rounded bg-yellow-100 text-yellow-800">
          Pending
        </span>
      );
    }
    if (edge.validation_status === 'approved') {
      return (
        <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-800">
          Approved
        </span>
      );
    }
    return (
      <span className="px-2 py-1 text-xs rounded bg-red-100 text-red-800">
        Rejected
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading edges...</div>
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
          <h1 className="text-3xl font-bold text-gray-900">Edges</h1>
          <p className="text-gray-600 mt-1">
            {filteredEdges.length} of {thinkingMap.edges.length} relationships
          </p>
        </div>
        <Link
          to="/edges/validate"
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Validate Edges
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search edges by ID, relation, or node titles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Relation Type</label>
            <select
              value={selectedRelation}
              onChange={(e) => setSelectedRelation(e.target.value as EdgeRelation | 'all')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {allRelations.map((rel) => (
                <option key={rel} value={rel}>
                  {rel === 'all' ? 'All Relations' : rel.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Validation Status</label>
            <select
              value={selectedValidation === null ? 'null' : selectedValidation}
              onChange={(e) =>
                setSelectedValidation(
                  e.target.value === 'null' ? null : (e.target.value as ValidationStatus | 'all')
                )
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="null">Pending/Unvalidated</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Edge List */}
      {filteredEdges.length > 0 ? (
        <div className="space-y-3">
          {filteredEdges.map((edge) => (
            <Link
              key={edge.id}
              to={`/edges/${edge.id}`}
              className="block bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="font-medium text-gray-900">
                      {getNodeTitle(edge.from)}
                    </span>
                    <ArrowRight size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-600 font-medium">
                      {edge.rel.replace(/_/g, ' ')}
                    </span>
                    <ArrowRight size={16} className="text-gray-400" />
                    <span className="font-medium text-gray-900">
                      {getNodeTitle(edge.to)}
                    </span>
                  </div>
                  {edge.rationale && (
                    <span className="text-sm text-gray-500 italic max-w-md truncate">
                      {edge.rationale}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {getValidationBadge(edge)}
                  {edge.strength && (
                    <span className="text-xs text-gray-500">
                      {edge.strength}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500">No edges found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

