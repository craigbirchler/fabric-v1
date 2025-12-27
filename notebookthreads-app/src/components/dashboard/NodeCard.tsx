import { Link } from 'react-router-dom';
import type { Node } from '../../types/thinkingMap';
import { Tag, Circle } from 'lucide-react';

interface NodeCardProps {
  node: Node;
}

export const NodeCard = ({ node }: NodeCardProps) => {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/7ac61d14-44b5-4a72-8e0b-43702c4db0f8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'NodeCard.tsx:9',message:'NodeCard render',data:{nodeId:node.id,nodeType:node.type,nodeTitle:node.title,nodeStatus:node.status},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix'})}).catch(()=>{});
  // #endregion
  const statusColors = {
    active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    dormant: 'bg-slate-100 text-slate-700 border-slate-200',
    historical: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  const typeLabels: Record<Node['type'], string> = {
    focus_area: 'Focus Area',
    artifact: 'Artifact',
    outcome: 'Outcome',
    question_set: 'Questions',
  };
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/7ac61d14-44b5-4a72-8e0b-43702c4db0f8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'NodeCard.tsx:21',message:'NodeCard type label',data:{nodeType:node.type,typeLabel:typeLabels[node.type]},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix'})}).catch(()=>{});
  // #endregion

  return (
    <Link
      to={`/nodes/${node.id}`}
      className="block p-5 rounded-xl border border-slate-200/60 bg-gradient-to-br from-slate-50/80 to-white hover:from-white hover:to-slate-50 hover:border-blue-300/60 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-blue-600 transition-colors flex-1 min-w-0">
          {node.title}
        </h3>
        <span
          className={`px-3 py-1 text-xs font-bold rounded-full border-2 ${statusColors[node.status]} flex-shrink-0 shadow-sm`}
        >
          {node.status}
        </span>
      </div>
      <div className="flex items-center gap-2.5 text-sm text-slate-600 mb-4">
        <div className="w-2 h-2 rounded-full bg-blue-400 shadow-sm"></div>
        <span className="font-semibold text-slate-700">{typeLabels[node.type]}</span>
      </div>
      {node.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-200/60">
          {node.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white text-slate-700 rounded-lg border border-slate-200 shadow-sm hover:border-blue-300 hover:text-blue-700 transition-colors"
            >
              <Tag size={11} className="text-slate-400" />
              {tag}
            </span>
          ))}
          {node.tags.length > 3 && (
            <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-slate-500 bg-slate-50 rounded-lg">
              +{node.tags.length - 3} more
            </span>
          )}
        </div>
      )}
    </Link>
  );
};

