import { useParams, Link } from 'react-router-dom';
import { useThinkingMap } from '../../context/ThinkingMapContext';
import { ArrowLeft, Edit } from 'lucide-react';

export const EdgeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { thinkingMap } = useThinkingMap();

  if (!thinkingMap || !id) {
    return <div>Loading...</div>;
  }

  const edge = thinkingMap.edges.find((e) => e.id === id);

  if (!edge) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">Edge not found</p>
        <Link to="/edges" className="text-blue-600 hover:text-blue-800">
          ← Back to edges
        </Link>
      </div>
    );
  }

  const fromNode = thinkingMap.nodes.find((n) => n.id === edge.from);
  const toNode = thinkingMap.nodes.find((n) => n.id === edge.to);

  const getValidationBadge = () => {
    if (!edge.validation_status || edge.validation_status === 'pending') {
      return (
        <span className="px-3 py-1 text-sm rounded-full bg-yellow-100 text-yellow-800">
          Pending Validation
        </span>
      );
    }
    if (edge.validation_status === 'approved') {
      return (
        <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-800">
          Approved
        </span>
      );
    }
    return (
      <span className="px-3 py-1 text-sm rounded-full bg-red-100 text-red-800">
        Rejected
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/edges"
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">Edge Details</h1>
          <p className="text-gray-600 mt-1">ID: {edge.id}</p>
        </div>
        {(!edge.validation_status || edge.validation_status === 'pending') && (
          <Link
            to={`/edges/${id}/validate`}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Edit size={18} />
            Validate
          </Link>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-6 space-y-6">
        {/* Relationship */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Relationship</h2>
          <div className="flex items-center gap-4">
            <Link
              to={`/nodes/${edge.from}`}
              className="px-4 py-2 bg-blue-50 text-blue-900 rounded-lg hover:bg-blue-100 font-medium"
            >
              {fromNode?.title || edge.from}
            </Link>
            <span className="text-xl font-bold text-gray-700">
              {edge.rel.replace(/_/g, ' ').toUpperCase()}
            </span>
            <Link
              to={`/nodes/${edge.to}`}
              className="px-4 py-2 bg-purple-50 text-purple-900 rounded-lg hover:bg-purple-100 font-medium"
            >
              {toNode?.title || edge.to}
            </Link>
          </div>
        </div>

        {/* Validation Status */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Validation Status</h2>
          <div className="flex items-center gap-3">
            {getValidationBadge()}
            {edge.validated_by && (
              <span className="text-sm text-gray-600">
                by {edge.validated_by}
              </span>
            )}
            {edge.validated_at && (
              <span className="text-sm text-gray-500">
                on {new Date(edge.validated_at).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {edge.rationale && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-1">Rationale</h3>
              <p className="text-gray-600">{edge.rationale}</p>
            </div>
          )}
          {edge.strength && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-1">Strength</h3>
              <p className="text-gray-600 capitalize">{edge.strength}</p>
            </div>
          )}
          {edge.basis && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-1">Basis</h3>
              <p className="text-gray-600 capitalize">{edge.basis}</p>
            </div>
          )}
          {edge.created_at && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-1">Created</h3>
              <p className="text-gray-600">
                {new Date(edge.created_at).toLocaleString()}
              </p>
            </div>
          )}
          {edge.updated_at && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-1">Updated</h3>
              <p className="text-gray-600">
                {new Date(edge.updated_at).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

