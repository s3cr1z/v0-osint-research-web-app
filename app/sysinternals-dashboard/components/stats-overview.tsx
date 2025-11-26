'use client';

import { Card } from '@/components/ui/card';
import { SystemStats } from '@/lib/sysinternals-types';
import { AlertCircle, AlertTriangle, Info, XCircle, Activity, TrendingDown } from 'lucide-react';

interface StatsOverviewProps {
  stats: SystemStats;
}

export default function StatsOverview({ stats }: StatsOverviewProps) {
  const statCards = [
    {
      title: 'Critical Events',
      value: stats.criticalCount,
      icon: XCircle,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
      trend: -12,
    },
    {
      title: 'Errors',
      value: stats.errorCount,
      icon: AlertCircle,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
      trend: 5,
    },
    {
      title: 'Warnings',
      value: stats.warningCount,
      icon: AlertTriangle,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/20',
      trend: -8,
    },
    {
      title: 'Information',
      value: stats.informationCount,
      icon: Info,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      trend: 3,
    },
    {
      title: 'System Crashes',
      value: stats.crashCount,
      icon: Activity,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      trend: 0,
    },
    {
      title: 'Total Events',
      value: stats.totalEvents.toLocaleString(),
      icon: TrendingDown,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/20',
      trend: 15,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {statCards.map((stat, index) => (
        <div
          key={stat.title}
          className="animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <Card className={`bg-card border ${stat.borderColor} p-4 hover:border-opacity-50 transition-all duration-300 hover:scale-105`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                {stat.trend !== 0 && (
                  <div className="flex items-center gap-1 mt-2">
                    <span className={`text-xs ${stat.trend > 0 ? 'text-red-400' : 'text-green-400'}`}>
                      {stat.trend > 0 ? '↑' : '↓'} {Math.abs(stat.trend)}%
                    </span>
                    <span className="text-xs text-gray-500">vs last 24h</span>
                  </div>
                )}
              </div>
              <div className={`${stat.bgColor} ${stat.color} p-2 rounded-lg`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
