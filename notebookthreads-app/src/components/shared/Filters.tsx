import type { Node, NodeType, NodeStatus } from '../../types/thinkingMap';

interface FiltersProps {
  nodes: Node[];
  selectedType: NodeType | 'all';
  selectedStatus: NodeStatus | 'all';
  selectedTag: string | 'all';
  onTypeChange: (type: NodeType | 'all') => void;
  onStatusChange: (status: NodeStatus | 'all') => void;
  onTagChange: (tag: string | 'all') => void;
}

export const Filters = ({
  nodes,
  selectedType,
  selectedStatus,
  selectedTag,
  onTypeChange,
  onStatusChange,
  onTagChange,
}: FiltersProps) => {
  const allTags = Array.from(
    new Set(nodes.flatMap((node) => node.tags))
  ).sort();

  const nodeTypes: (NodeType | 'all')[] = ['all', 'focus_area', 'artifact', 'outcome', 'question_set'];
  const statuses: (NodeStatus | 'all')[] = ['all', 'active', 'dormant', 'historical'];

  const typeLabels: Record<NodeType, string> = {
    focus_area: 'Focus Area',
    artifact: 'Artifact',
    outcome: 'Outcome',
    question_set: 'Questions',
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Filters</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Type Filter */}
        <div>
          <label className="block text-xs text-gray-600 mb-1">Type</label>
          <select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value as NodeType | 'all')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {nodeTypes.map((type) => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Types' : typeLabels[type]}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-xs text-gray-600 mb-1">Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value as NodeStatus | 'all')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Tag Filter */}
        <div>
          <label className="block text-xs text-gray-600 mb-1">Tag</label>
          <select
            value={selectedTag}
            onChange={(e) => onTagChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Tags</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

