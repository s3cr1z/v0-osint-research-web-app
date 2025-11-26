'use client';

import { TimeSeriesData } from '@/lib/sysinternals-types';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface TimelineChartProps {
  data: TimeSeriesData[];
}

export default function TimelineChart({ data }: TimelineChartProps) {
  const formattedData = data.map((item) => ({
    time: new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(item.timestamp),
    Critical: item.critical,
    Errors: item.errors,
    Warnings: item.warnings,
    Information: item.information,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-xl">
          <p className="text-sm font-semibold text-white mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-4 text-xs">
              <span style={{ color: entry.color }}>{entry.name}:</span>
              <span className="font-bold text-white">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={350}>
      <AreaChart
        data={formattedData}
        margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0,
        }}
      >
        <defs>
          <linearGradient id="colorCritical" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorErrors" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorWarnings" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#eab308" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorInformation" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
        <XAxis
          dataKey="time"
          stroke="#6b7280"
          style={{ fontSize: '12px' }}
          tickLine={false}
        />
        <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '12px' }}
          iconType="circle"
          iconSize={8}
        />
        <Area
          type="monotone"
          dataKey="Critical"
          stackId="1"
          stroke="#ef4444"
          fillOpacity={1}
          fill="url(#colorCritical)"
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="Errors"
          stackId="1"
          stroke="#f97316"
          fillOpacity={1}
          fill="url(#colorErrors)"
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="Warnings"
          stackId="1"
          stroke="#eab308"
          fillOpacity={1}
          fill="url(#colorWarnings)"
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="Information"
          stackId="1"
          stroke="#3b82f6"
          fillOpacity={1}
          fill="url(#colorInformation)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
