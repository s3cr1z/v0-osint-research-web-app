'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CrashLog } from '@/lib/sysinternals-types';
import {
  AlertOctagon,
  ChevronDown,
  ChevronRight,
  Cpu,
  HardDrive,
  Terminal,
  FileCode,
} from 'lucide-react';

interface CrashLogAnalyzerProps {
  crashes: CrashLog[];
}

export default function CrashLogAnalyzer({ crashes }: CrashLogAnalyzerProps) {
  const [expandedCrash, setExpandedCrash] = useState<string | null>(null);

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

  const getSeverityColor = (exceptionCode: string) => {
    // Critical exceptions
    if (exceptionCode.includes('c0000005') || exceptionCode.includes('c0000409')) {
      return {
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        borderColor: 'border-red-500',
        label: 'Critical',
      };
    }
    // High severity
    if (exceptionCode.includes('c0000374') || exceptionCode.includes('c000041d')) {
      return {
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
        borderColor: 'border-orange-500',
        label: 'High',
      };
    }
    // Medium severity
    return {
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500',
      label: 'Medium',
    };
  };

  // Calculate crash statistics
  const crashesByProcess = crashes.reduce((acc, crash) => {
    acc[crash.processName] = (acc[crash.processName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topCrashingProcesses = Object.entries(crashesByProcess)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-red-500/20 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-1">Total Crashes</p>
              <p className="text-3xl font-bold text-red-500">{crashes.length}</p>
            </div>
            <AlertOctagon className="w-8 h-8 text-red-500" />
          </div>
        </Card>

        <Card className="bg-card border-orange-500/20 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-1">Affected Processes</p>
              <p className="text-3xl font-bold text-orange-500">
                {Object.keys(crashesByProcess).length}
              </p>
            </div>
            <Cpu className="w-8 h-8 text-orange-500" />
          </div>
        </Card>

        <Card className="bg-card border-yellow-500/20 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-1">Most Affected</p>
              <p className="text-lg font-bold text-yellow-500">
                {topCrashingProcesses[0]?.[0] || 'N/A'}
              </p>
              <p className="text-xs text-gray-500">
                {topCrashingProcesses[0]?.[1] || 0} crashes
              </p>
            </div>
            <HardDrive className="w-8 h-8 text-yellow-500" />
          </div>
        </Card>
      </div>

      {/* Top Crashing Processes */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <FileCode className="w-5 h-5 text-blue-400" />
          Top Crashing Processes
        </h3>
        <div className="space-y-2">
          {topCrashingProcesses.map(([process, count], index) => (
            <div key={process} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono text-gray-400">#{index + 1}</span>
                <span className="text-sm font-medium">{process}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-black rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                    style={{
                      width: `${(count / crashes.length) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-sm text-gray-400 w-12 text-right">{count}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Crash Details */}
      <Card className="bg-card border-border">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Terminal className="w-5 h-5 text-blue-400" />
            Crash Details
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Detailed information about system crashes and exceptions
          </p>
        </div>

        <ScrollArea className="h-[600px]">
          <div className="p-6 space-y-3">
            {crashes.map((crash) => {
              const severity = getSeverityColor(crash.exceptionCode);
              const isExpanded = expandedCrash === crash.id;

              return (
                <div
                  key={crash.id}
                  className={`border ${severity.borderColor} ${severity.bgColor} rounded-lg p-4 transition-all duration-300 hover:shadow-lg cursor-pointer`}
                  onClick={() => setExpandedCrash(isExpanded ? null : crash.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className={`${severity.bgColor} ${severity.color} p-2 rounded-lg flex-shrink-0`}>
                      <AlertOctagon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className={`${severity.color} text-xs`}>
                              {severity.label}
                            </Badge>
                            <span className="text-sm font-bold text-white">
                              {crash.processName}
                            </span>
                            <span className="text-xs text-gray-500">PID: {crash.processId}</span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-400">
                            <div>
                              <span className="text-gray-500">Exception:</span>{' '}
                              <span className="font-mono text-white">{crash.exceptionCode}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">Module:</span>{' '}
                              <span className="font-mono">{crash.faultingModule}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">Time:</span>{' '}
                              {formatDate(crash.timestamp)} {formatTime(crash.timestamp)}
                            </div>
                            <div>
                              <span className="text-gray-500">Offset:</span>{' '}
                              <span className="font-mono">{crash.errorOffset}</span>
                            </div>
                          </div>
                        </div>

                        <div className={`${severity.color} flex-shrink-0`}>
                          {isExpanded ? (
                            <ChevronDown className="w-5 h-5" />
                          ) : (
                            <ChevronRight className="w-5 h-5" />
                          )}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-border space-y-3">
                          <div>
                            <p className="text-xs text-gray-400 mb-2 font-semibold">
                              Module Version:
                            </p>
                            <div className="bg-black/50 rounded-lg p-2 font-mono text-xs text-gray-300">
                              {crash.faultingModuleVersion}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs text-gray-400 mb-2 font-semibold">
                              OS Version:
                            </p>
                            <div className="bg-black/50 rounded-lg p-2 font-mono text-xs text-gray-300">
                              {crash.osVersion}
                            </div>
                          </div>

                          {crash.stackTrace && (
                            <div>
                              <p className="text-xs text-gray-400 mb-2 font-semibold">
                                Stack Trace:
                              </p>
                              <div className="bg-black/50 rounded-lg p-3 font-mono text-xs text-gray-300 space-y-1">
                                {crash.stackTrace.split('\n').map((line, index) => (
                                  <div key={index} className="hover:bg-white/5 px-1 rounded">
                                    {line}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </Card>
    </div>
  );
}
