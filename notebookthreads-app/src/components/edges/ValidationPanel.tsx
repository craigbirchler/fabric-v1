import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useThinkingMap } from '../../context/ThinkingMapContext';
import { ValidationService } from '../../services/validationService';
import type { Edge, EdgeRelation, Strength, Basis } from '../../types/thinkingMap';
import { CheckCircle, XCircle, Edit, ArrowRight, AlertCircle } from 'lucide-react';

export const ValidationPanel = () => {
  const { thinkingMap, updateEdge } = useThinkingMap();
  const [editingEdge, setEditingEdge] = useState<Edge | null>(null);
  const [editForm, setEditForm] = useState<Partial<Edge>>({});

  if (!thinkingMap) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">No data available</div>
      </div>
    );
  }

  const pendingEdges = ValidationService.getPendingEdges(thinkingMap.edges);
  const approvedCount = ValidationService.getValidatedEdges(thinkingMap.edges).length;
  const rejectedCount = ValidationService.getRejectedEdges(thinkingMap.edges).length;

  const getNodeTitle = (nodeId: string) => {
    return thinkingMap.nodes.find((n) => n.id === nodeId)?.title || nodeId;
  };

  const handleApprove = (edge: Edge) => {
    const validated = ValidationService.validateEdge(edge, 'approved', 'user');
    updateEdge(validated);
  };

  const handleReject = (edge: Edge) => {
    const validated = ValidationService.validateEdge(edge, 'rejected', 'user');
    updateEdge(validated);
  };

  const handleStartEdit = (edge: Edge) => {
    setEditingEdge(edge);
    setEditForm({
      rationale: edge.rationale || '',
      strength: edge.strength || null,
      basis: edge.basis || null,
      rel: edge.rel,
    });
  };

  const handleSaveEdit = () => {
    if (!editingEdge) return;

    const updated: Edge = {
      ...editingEdge,
      ...editForm,
      updated_at: new Date().toISOString(),
    };

    updateEdge(updated);
    setEditingEdge(null);
    setEditForm({});
  };

  const handleCancelEdit = () => {
    setEditingEdge(null);
    setEditForm({});
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Validation Panel</h1>
        <p className="text-gray-600 mt-1">
          Review and validate relationship suggestions
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="text-yellow-600" size={20} />
            <span className="text-sm font-medium text-yellow-800">Pending</span>
          </div>
          <p className="text-2xl font-bold text-yellow-900">{pendingEdges.length}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-sm font-medium text-green-800">Approved</span>
          </div>
          <p className="text-2xl font-bold text-green-900">{approvedCount}</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="text-red-600" size={20} />
            <span className="text-sm font-medium text-red-800">Rejected</span>
          </div>
          <p className="text-2xl font-bold text-red-900">{rejectedCount}</p>
        </div>
      </div>

      {/* Pending Edges */}
      {pendingEdges.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <CheckCircle className="mx-auto text-green-500 mb-4" size={48} />
          <p className="text-gray-500 text-lg">All edges have been validated!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingEdges.map((edge) => {
            const isEditing = editingEdge?.id === edge.id;

            if (isEditing) {
              return (
                <div
                  key={edge.id}
                  className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6"
                >
                  <h3 className="font-semibold text-gray-900 mb-4">Editing Edge: {edge.id}</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Relation
                      </label>
                      <select
                        value={editForm.rel || edge.rel}
                        onChange={(e) =>
                          setEditForm({ ...editForm, rel: e.target.value as EdgeRelation })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      >
                        <option value="evidenced_by">evidenced_by</option>
                        <option value="informs">informs</option>
                        <option value="visualizes">visualizes</option>
                        <option value="constrained_by">constrained_by</option>
                        <option value="references">references</option>
                        <option value="about">about</option>
                        <option value="uses">uses</option>
                        <option value="supports">supports</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Strength
                      </label>
                      <select
                        value={editForm.strength || ''}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            strength: e.target.value === '' ? null : (e.target.value as Strength),
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      >
                        <option value="">None</option>
                        <option value="strong">Strong</option>
                        <option value="moderate">Moderate</option>
                        <option value="weak">Weak</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Basis
                      </label>
                      <select
                        value={editForm.basis || ''}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            basis: e.target.value === '' ? null : (e.target.value as Basis),
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      >
                        <option value="">None</option>
                        <option value="objective">Objective</option>
                        <option value="subjective">Subjective</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Rationale
                    </label>
                    <textarea
                      value={editForm.rationale || ''}
                      onChange={(e) => setEditForm({ ...editForm, rationale: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveEdit}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleApprove({ ...edge, ...editForm } as Edge)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Save & Approve
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={edge.id}
                className="bg-white border-2 border-yellow-300 rounded-lg p-6 shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Link
                        to={`/nodes/${edge.from}`}
                        className="font-medium text-blue-600 hover:text-blue-800"
                      >
                        {getNodeTitle(edge.from)}
                      </Link>
                      <ArrowRight size={16} className="text-gray-400" />
                      <span className="font-medium text-gray-700">
                        {edge.rel.replace(/_/g, ' ')}
                      </span>
                      <ArrowRight size={16} className="text-gray-400" />
                      <Link
                        to={`/nodes/${edge.to}`}
                        className="font-medium text-purple-600 hover:text-purple-800"
                      >
                        {getNodeTitle(edge.to)}
                      </Link>
                    </div>
                    {edge.rationale && (
                      <p className="text-sm text-gray-600 italic mb-2">{edge.rationale}</p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      {edge.strength && <span>Strength: {edge.strength}</span>}
                      {edge.basis && <span>Basis: {edge.basis}</span>}
                      <span>ID: {edge.id}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleApprove(edge)}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <CheckCircle size={18} />
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(edge)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <XCircle size={18} />
                    Reject
                  </button>
                  <button
                    onClick={() => handleStartEdit(edge)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Edit size={18} />
                    Edit
                  </button>
                  <Link
                    to={`/edges/${edge.id}`}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

