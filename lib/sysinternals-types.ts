export type EventLogLevel = 'error' | 'warning' | 'information' | 'critical';

export interface EventLog {
  id: string;
  timestamp: Date;
  level: EventLogLevel;
  source: string;
  eventId: number;
  taskCategory: string;
  message: string;
  computerName: string;
  user?: string;
  details?: string;
}

export interface CrashLog {
  id: string;
  timestamp: Date;
  processName: string;
  processId: number;
  exceptionCode: string;
  faultingModule: string;
  faultingModuleVersion: string;
  errorOffset: string;
  osVersion: string;
  crashDump?: string;
  stackTrace?: string;
}

export interface SystemStats {
  totalEvents: number;
  errorCount: number;
  warningCount: number;
  informationCount: number;
  criticalCount: number;
  crashCount: number;
  uptimeHours: number;
  lastCrashTime?: Date;
}

export interface TimeSeriesData {
  timestamp: Date;
  errors: number;
  warnings: number;
  information: number;
  critical: number;
}
