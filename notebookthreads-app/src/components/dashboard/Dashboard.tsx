import { useThinkingMap } from '../../context/ThinkingMapContext';
import { ValidationService } from '../../services/validationService';
import { NodeCard } from './NodeCard';
import { Network, Link2, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const { thinkingMap, isLoading, error } = useThinkingMap();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading thinking map...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-500">Error: {error}</div>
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

  const pendingCount = ValidationService.countPending(thinkingMap.edges);
  const activeNodes = thinkingMap.nodes.filter((n) => n.status === 'active');
  const recentEvents = [...thinkingMap.events]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5);

  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/7ac61d14-44b5-4a72-8e0b-43702c4db0f8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Dashboard.tsx:34',message:'Dashboard render - data loaded',data:{nodesCount:thinkingMap.nodes.length,edgesCount:thinkingMap.edges.length,eventsCount:thinkingMap.events.length,pendingCount,activeNodesCount:activeNodes.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
  // #endregion

  const stats = [
    {
      label: 'Total Nodes',
      value: thinkingMap.nodes.length,
      icon: Network,
      color: 'bg-blue-500',
      link: '/nodes',
    },
    {
      label: 'Total Edges',
      value: thinkingMap.edges.length,
      icon: Link2,
      color: 'bg-purple-500',
      link: '/edges',
    },
    {
      label: 'Pending Validations',
      value: pendingCount,
      icon: pendingCount > 0 ? AlertCircle : CheckCircle,
      color: pendingCount > 0 ? 'bg-red-500' : 'bg-green-500',
      link: '/edges/validate',
    },
    {
      label: 'Events',
      value: thinkingMap.events.length,
      icon: Clock,
      color: 'bg-gray-500',
      link: '/events',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent mb-3 tracking-tight">
          Dashboard
        </h1>
        <p className="text-lg text-slate-600 font-medium">Overview of your thinking map</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          // #region agent log
          fetch('http://127.0.0.1:7242/ingest/7ac61d14-44b5-4a72-8e0b-43702c4db0f8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Dashboard.tsx:82',message:'Stat card rendering',data:{label:stat.label,value:stat.value,color:stat.color},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix'})}).catch(()=>{});
          // #endregion
          return (
            <Link
              key={stat.label}
              to={stat.link}
              className="group relative bg-white rounded-2xl shadow-md border border-slate-200/60 p-6 hover:shadow-xl hover:border-slate-300 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider truncate">{stat.label}</p>
                  <p className="text-5xl font-extrabold bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3.5 rounded-xl flex-shrink-0 ml-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Nodes */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200/60 overflow-hidden">
          <div className="px-7 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Active Nodes</h2>
              <Link
                to="/nodes"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                View all →
              </Link>
            </div>
          </div>
          <div className="p-6 bg-white">
            <div className="space-y-3">
              {activeNodes.slice(0, 5).map((node) => (
                <NodeCard key={node.id} node={node} />
              ))}
              {activeNodes.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-500 font-medium">No active nodes</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Events */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200/60 overflow-hidden">
          <div className="px-7 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Recent Events</h2>
              <Link
                to="/events"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                View all →
              </Link>
            </div>
          </div>
          <div className="p-6 bg-white">
            <div className="space-y-3">
              {recentEvents.map((event) => (
                <div
                  key={event.id}
                  className="border-l-4 border-blue-500 pl-5 py-4 rounded-r-xl bg-gradient-to-r from-blue-50/50 to-transparent hover:from-blue-50 hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <p className="text-sm font-semibold text-slate-900 leading-relaxed flex-1">
                      {event.summary}
                    </p>
                    <span className="text-xs font-semibold text-slate-500 whitespace-nowrap bg-white px-2 py-1 rounded-md border border-slate-200">
                      {new Date(event.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">
                    <span className="font-bold text-slate-700">{event.type}</span> • Affects {event.affects.length} node(s)
                  </p>
                </div>
              ))}
              {recentEvents.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-500 font-medium">No events</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

