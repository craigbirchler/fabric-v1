import { useParams, Link } from 'react-router-dom';
import { useThinkingMap } from '../../context/ThinkingMapContext';
import { ArrowLeft, Edit, Tag, Circle } from 'lucide-react';
import type { ContentBlock } from '../../types/thinkingMap';

export const NodeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { thinkingMap } = useThinkingMap();

  if (!thinkingMap || !id) {
    return <div>Loading...</div>;
  }

  const node = thinkingMap.nodes.find((n) => n.id === id);

  if (!node) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">Node not found</p>
        <Link to="/nodes" className="text-blue-600 hover:text-blue-800">
          ← Back to nodes
        </Link>
      </div>
    );
  }

  const relatedEdges = thinkingMap.edges.filter(
    (e) => e.from === id || e.to === id
  );

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    dormant: 'bg-gray-100 text-gray-800',
    historical: 'bg-blue-100 text-blue-800',
  };

  const typeLabels: Record<typeof node.type, string> = {
    focus_area: 'Focus Area',
    artifact: 'Artifact',
    outcome: 'Outcome',
    question_set: 'Questions',
  };

  const renderContentBlock = (block: ContentBlock, index: number) => {
    if (block.kind === 'bullets') {
      return (
        <div key={index} className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-2">{block.title}</h4>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {block.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      );
    } else {
      return (
        <div key={index} className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-2">{block.title}</h4>
          <p className="text-gray-700">{block.body}</p>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/nodes"
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">{node.title}</h1>
          <div className="flex items-center gap-4 mt-2">
            <span className="flex items-center gap-2 text-sm text-gray-600">
              <Circle size={16} />
              {typeLabels[node.type]}
            </span>
            <span
              className={`px-3 py-1 text-sm rounded-full ${statusColors[node.status]}`}
            >
              {node.status}
            </span>
            <span className="text-sm text-gray-500">ID: {node.id}</span>
          </div>
        </div>
        <Link
          to={`/nodes/${id}/edit`}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Edit size={18} />
          Edit
        </Link>
      </div>

      {node.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {node.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              <Tag size={14} />
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Content</h2>
        <div className="space-y-4">
          {node.content.length > 0 ? (
            node.content.map((block, index) => renderContentBlock(block, index))
          ) : (
            <p className="text-gray-500">No content</p>
          )}
        </div>
      </div>

      {relatedEdges.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Related Connections ({relatedEdges.length})
          </h2>
          <div className="space-y-2">
            {relatedEdges.map((edge) => {
              const relatedNodeId = edge.from === id ? edge.to : edge.from;
              const relatedNode = thinkingMap.nodes.find(
                (n) => n.id === relatedNodeId
              );
              const direction = edge.from === id ? 'to' : 'from';

              return (
                <Link
                  key={edge.id}
                  to={`/edges/${edge.id}`}
                  className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-600">
                        {direction === 'to' ? '→' : '←'} {edge.rel}
                      </span>
                      <span className="text-sm font-medium text-gray-900 ml-2">
                        {relatedNode?.title || relatedNodeId}
                      </span>
                    </div>
                    {edge.validation_status && (
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          edge.validation_status === 'approved'
                            ? 'bg-green-100 text-green-800'
                            : edge.validation_status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {edge.validation_status}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

