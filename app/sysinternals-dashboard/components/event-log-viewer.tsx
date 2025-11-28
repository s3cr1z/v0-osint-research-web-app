'use client';

import { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { EventLog, EventLogLevel } from '@/lib/sysinternals-types';
import { Search, AlertCircle, AlertTriangle, Info, XCircle, ChevronDown, ChevronRight } from 'lucide-react';

interface EventLogViewerProps {
  logs: EventLog[];
  selectedLevel: EventLogLevel | 'all';
  onLevelChange: (level: EventLogLevel | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function EventLogViewer({
  logs,
  selectedLevel,
  onLevelChange,
  searchQuery,
  onSearchChange,
}: EventLogViewerProps) {
  const [expandedLog, setExpandedLog] = useState<string | null>(null);

  const levelConfig = {
    critical: {
      icon: XCircle,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500',
      label: 'Critical',
    },
    error: {
      icon: AlertCircle,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500',
      label: 'Error',
    },
    warning: {
      icon: AlertTriangle,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500',
      label: 'Warning',
    },
    information: {
      icon: Info,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500',
      label: 'Info',
    },
  };

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const matchesLevel = selectedLevel === 'all' || log.level === selectedLevel;
      const matchesSearch =
        searchQuery === '' ||
        log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.eventId.toString().includes(searchQuery);
      return matchesLevel && matchesSearch;
    });
  }, [logs, selectedLevel, searchQuery]);

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  return (
    <Card className="bg-card border-border">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search logs by message, source, or event ID..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-black border-border"
            />
          </div>

          {/* Level Filters */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => onLevelChange('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedLevel === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-card border border-border text-gray-400 hover:text-white'
              }`}
            >
              All
            </button>
            {Object.entries(levelConfig).map(([level, config]) => {
              const Icon = config.icon;
              return (
                <button
                  key={level}
                  onClick={() => onLevelChange(level as EventLogLevel)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                    selectedLevel === level
                      ? `${config.bgColor} ${config.color} border ${config.borderColor}`
                      : 'bg-card border border-border text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {config.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-400">
          Showing {filteredLogs.length} of {logs.length} events
        </div>
      </div>

      <ScrollArea className="h-[600px]">
        <div className="p-6 space-y-3">
          {filteredLogs.map((log) => {
            const config = levelConfig[log.level];
            const Icon = config.icon;
            const isExpanded = expandedLog === log.id;

            return (
              <div
                key={log.id}
                className={`border ${config.borderColor} ${config.bgColor} rounded-lg p-4 transition-all duration-300 hover:shadow-lg cursor-pointer`}
                onClick={() => setExpandedLog(isExpanded ? null : log.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={`${config.bgColor} ${config.color} p-2 rounded-lg flex-shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className={`${config.color} text-xs`}>
                            {config.label.toUpperCase()}
                          </Badge>
                          <span className="text-xs text-gray-500">Event ID: {log.eventId}</span>
                          <span className="text-xs text-gray-500">•</span>
                          <span className="text-xs text-gray-500">{log.source}</span>
                        </div>
                        <p className="text-sm font-medium text-white mb-1">{log.message}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                          <span>{formatDate(log.timestamp)}</span>
                          <span>{formatTime(log.timestamp)}</span>
                          <span>•</span>
                          <span>{log.computerName}</span>
                          {log.user && (
                            <>
                              <span>•</span>
                              <span>{log.user}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className={`${config.color} flex-shrink-0`}>
                        {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                      </div>
                    </div>

                    {isExpanded && log.details && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <p className="text-xs text-gray-400 mb-2 font-semibold">Details:</p>
                        <div className="bg-black/50 rounded-lg p-3 font-mono text-xs text-gray-300">
                          {log.details}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {filteredLogs.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Info className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No events found matching your criteria</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}
