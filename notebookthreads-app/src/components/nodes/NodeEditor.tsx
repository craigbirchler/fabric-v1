import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useThinkingMap } from '../../context/ThinkingMapContext';
import type { Node, NodeType, NodeStatus } from '../../types/thinkingMap';
import { Save, X } from 'lucide-react';

export const NodeEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { thinkingMap, updateNode, createNode } = useThinkingMap();
  const isNew = id === 'new';

  const [node, setNode] = useState<Partial<Node>>({
    id: '',
    type: 'focus_area',
    title: '',
    status: 'active',
    tags: [],
    content: [],
  });

  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (!isNew && thinkingMap && id) {
      const existing = thinkingMap.nodes.find((n) => n.id === id);
      if (existing) {
        setNode(existing);
      }
    }
  }, [id, isNew, thinkingMap]);

  const handleSave = () => {
    if (!node.id || !node.title || !node.type || !node.status) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      if (isNew) {
        createNode(node as Node);
      } else {
        updateNode(node as Node);
      }
      navigate(`/nodes/${node.id}`);
    } catch (error) {
      alert(`Error saving node: ${error}`);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !node.tags?.includes(tagInput.trim())) {
      setNode({
        ...node,
        tags: [...(node.tags || []), tagInput.trim()],
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setNode({
      ...node,
      tags: node.tags?.filter((t) => t !== tag) || [],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">
          {isNew ? 'Create New Node' : 'Edit Node'}
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <X size={18} />
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save size={18} />
            Save
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ID *
          </label>
          <input
            type="text"
            value={node.id || ''}
            onChange={(e) => setNode({ ...node, id: e.target.value })}
            disabled={!isNew}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            placeholder="e.g., FA-01"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type *
            </label>
            <select
              value={node.type || 'focus_area'}
              onChange={(e) =>
                setNode({ ...node, type: e.target.value as NodeType })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="focus_area">Focus Area</option>
              <option value="artifact">Artifact</option>
              <option value="outcome">Outcome</option>
              <option value="question_set">Question Set</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status *
            </label>
            <select
              value={node.status || 'active'}
              onChange={(e) =>
                setNode({ ...node, status: e.target.value as NodeStatus })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="active">Active</option>
              <option value="dormant">Dormant</option>
              <option value="historical">Historical</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title *
          </label>
          <input
            type="text"
            value={node.title || ''}
            onChange={(e) => setNode({ ...node, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter node title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddTag();
                }
              }}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Add a tag and press Enter"
            />
            <button
              onClick={handleAddTag}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {node.tags?.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
              >
                {tag}
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="hover:text-blue-900"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Content (JSON format - advanced editing)
          </label>
          <textarea
            value={JSON.stringify(node.content || [], null, 2)}
            onChange={(e) => {
              try {
                const parsed = JSON.parse(e.target.value);
                setNode({ ...node, content: parsed });
              } catch {
                // Invalid JSON, don't update
              }
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
            rows={10}
          />
          <p className="text-xs text-gray-500 mt-1">
            Content is stored as JSON. Format: [{"{kind: 'bullets', title: '...', items: ['...']}"}] or [{"{kind: 'section', title: '...', body: '...'}"}]
          </p>
        </div>
      </div>
    </div>
  );
};

