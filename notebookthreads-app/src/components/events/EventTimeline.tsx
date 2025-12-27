import { useState, useMemo } from 'react';
import { useThinkingMap } from '../../context/ThinkingMapContext';
import type { Event, EventType } from '../../types/thinkingMap';
import { Clock, Calendar, Search } from 'lucide-react';

export const EventTimeline = () => {
  const { thinkingMap, isLoading } = useThinkingMap();
  const [selectedType, setSelectedType] = useState<EventType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = useMemo(() => {
    if (!thinkingMap) return [];

    let filtered: Event[] = [...thinkingMap.events].sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    // Type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter((event) => event.type === selectedType);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (event) =>
          event.summary.toLowerCase().includes(query) ||
          event.id.toLowerCase().includes(query) ||
          event.type.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [thinkingMap, selectedType, searchQuery]);

  const eventTypes: (EventType | 'all')[] = ['all', 'revision', 'movement', 'validation'];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading events...</div>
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

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString(),
      full: date.toLocaleString(),
    };
  };

  const getEventTypeColor = (type: EventType) => {
    switch (type) {
      case 'revision':
        return 'bg-blue-500';
      case 'movement':
        return 'bg-green-500';
      case 'validation':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Event Timeline</h1>
        <p className="text-gray-600 mt-1">
          {filteredEvents.length} of {thinkingMap.events.length} events
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search events by summary, ID, or type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <label className="block text-xs text-gray-600 mb-2">Event Type</label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as EventType | 'all')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Timeline */}
      {filteredEvents.length > 0 ? (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

            <div className="space-y-6">
              {filteredEvents.map((event) => {
                const dateInfo = formatDate(event.timestamp);

                return (
                  <div key={event.id} className="relative pl-12">
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-0 top-1 w-8 h-8 rounded-full ${getEventTypeColor(
                        event.type
                      )} border-4 border-white shadow`}
                    ></div>

                    {/* Event content */}
                    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {event.summary}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {dateInfo.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={14} />
                              {dateInfo.time}
                            </span>
                            <span
                              className={`px-2 py-1 rounded text-xs text-white ${getEventTypeColor(
                                event.type
                              )}`}
                            >
                              {event.type}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">ID: {event.id}</span>
                      </div>

                      {event.affects.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <p className="text-xs text-gray-600 mb-1">
                            Affects {event.affects.length} node(s):
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {event.affects.slice(0, 5).map((nodeId) => {
                              const node = thinkingMap.nodes.find((n) => n.id === nodeId);
                              return (
                                <span
                                  key={nodeId}
                                  className="px-2 py-1 bg-white border border-gray-300 rounded text-xs"
                                >
                                  {node?.title || nodeId}
                                </span>
                              );
                            })}
                            {event.affects.length > 5 && (
                              <span className="px-2 py-1 text-xs text-gray-500">
                                +{event.affects.length - 5} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {event.payload_json && (
                        <details className="mt-3">
                          <summary className="text-xs text-gray-600 cursor-pointer hover:text-gray-800">
                            View payload
                          </summary>
                          <pre className="mt-2 p-2 bg-white rounded text-xs overflow-auto max-h-40">
                            {JSON.stringify(JSON.parse(event.payload_json), null, 2)}
                          </pre>
                        </details>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500">No events found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

