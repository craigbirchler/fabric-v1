import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Network, Link2, CheckCircle, Clock } from 'lucide-react';
import { useThinkingMap } from '../../context/ThinkingMapContext';
import { ValidationService } from '../../services/validationService';

export const Sidebar = () => {
  const location = useLocation();
  const { thinkingMap } = useThinkingMap();

  const pendingCount = thinkingMap
    ? ValidationService.countPending(thinkingMap.edges)
    : 0;

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/nodes', icon: Network, label: 'Nodes' },
    { path: '/edges', icon: Link2, label: 'Edges' },
    {
      path: '/edges/validate',
      icon: CheckCircle,
      label: 'Validate',
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    { path: '/events', icon: Clock, label: 'Events' },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white h-screen fixed left-0 top-0 flex flex-col shadow-2xl z-50 border-r border-slate-700/50">
      <div className="p-6 border-b border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50"></div>
          <h1 className="text-xl font-bold text-white tracking-tight">NotebookThreads</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1.5 font-medium">Thinking Map</p>
      </div>
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30'
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  <Icon size={18} className="flex-shrink-0" />
                  <span className="font-medium text-sm">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center shadow-md">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {thinkingMap && (
        <div className="p-4 border-t border-slate-700/50 bg-slate-900/30">
          <div className="text-xs text-slate-400 space-y-2">
            <div>
              <div className="font-semibold text-slate-500 mb-0.5 text-[10px] uppercase tracking-wider">Owner</div>
              <div className="text-slate-300">{thinkingMap.meta.owner}</div>
            </div>
            <div>
              <div className="font-semibold text-slate-500 mb-0.5 text-[10px] uppercase tracking-wider">Updated</div>
              <div className="text-slate-300">{new Date(thinkingMap.meta.updatedAt).toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

