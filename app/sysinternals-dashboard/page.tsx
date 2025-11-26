'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Info,
  XCircle,
  Server,
  Clock,
  TrendingUp
} from 'lucide-react';
import { mockEventLogs, mockCrashLogs, mockSystemStats, mockTimeSeriesData } from '@/lib/sysinternals-mock-data';
import { EventLogLevel } from '@/lib/sysinternals-types';
import StatsOverview from './components/stats-overview';
import EventLogViewer from './components/event-log-viewer';
import CrashLogAnalyzer from './components/crash-log-analyzer';
import TimelineChart from './components/timeline-chart';

export default function SysinternalsDashboard() {
  const [selectedLevel, setSelectedLevel] = useState<EventLogLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-[1800px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Sysinternals Dashboard
            </h1>
            <p className="text-gray-400 mt-2">
              Real-time system event monitoring and crash analysis
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-lg border border-border">
              <Activity className="w-4 h-4 text-green-500 animate-pulse" />
              <span className="text-sm text-gray-400">Live Monitoring</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-lg border border-border">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-gray-400">
                Uptime: {mockSystemStats.uptimeHours.toFixed(1)}h
              </span>
            </div>
          </div>
        </div>

        {/* Statistics Overview */}
        <StatsOverview stats={mockSystemStats} />

        {/* Timeline Chart */}
        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Event Timeline (24h)
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                Hourly event distribution across severity levels
              </p>
            </div>
          </div>
          <TimelineChart data={mockTimeSeriesData} />
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="events" className="w-full">
          <TabsList className="grid w-full max-w-[500px] grid-cols-2 bg-card border border-border">
            <TabsTrigger value="events" className="data-[state=active]:bg-primary">
              <Server className="w-4 h-4 mr-2" />
              Event Logs
            </TabsTrigger>
            <TabsTrigger value="crashes" className="data-[state=active]:bg-primary">
              <XCircle className="w-4 h-4 mr-2" />
              Crash Logs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="events" className="mt-6">
            <EventLogViewer
              logs={mockEventLogs}
              selectedLevel={selectedLevel}
              onLevelChange={setSelectedLevel}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </TabsContent>

          <TabsContent value="crashes" className="mt-6">
            <CrashLogAnalyzer crashes={mockCrashLogs} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
