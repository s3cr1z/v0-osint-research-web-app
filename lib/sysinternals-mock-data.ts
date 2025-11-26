import { EventLog, CrashLog, SystemStats, TimeSeriesData } from './sysinternals-types';

// Mock event log data
export const mockEventLogs: EventLog[] = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    level: 'error',
    source: 'Application Error',
    eventId: 1000,
    taskCategory: 'Application',
    message: 'Application failed to start due to missing dependency',
    computerName: 'WORKSTATION-01',
    user: 'SYSTEM',
    details: 'The application failed to initialize because msvcr120.dll was not found.'
  },
  {
    id: '2',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    level: 'warning',
    source: 'Disk',
    eventId: 51,
    taskCategory: 'Storage',
    message: 'Disk performance degraded',
    computerName: 'WORKSTATION-01',
    user: 'N/A',
    details: 'The driver detected a controller error on \\Device\\Harddisk0\\DR0.'
  },
  {
    id: '3',
    timestamp: new Date(Date.now() - 1000 * 60 * 20),
    level: 'information',
    source: 'Service Control Manager',
    eventId: 7036,
    taskCategory: 'Service',
    message: 'The Windows Update service entered the running state',
    computerName: 'WORKSTATION-01',
    user: 'N/A'
  },
  {
    id: '4',
    timestamp: new Date(Date.now() - 1000 * 60 * 25),
    level: 'critical',
    source: 'Kernel-Power',
    eventId: 41,
    taskCategory: 'System',
    message: 'The system has rebooted without cleanly shutting down first',
    computerName: 'WORKSTATION-01',
    details: 'This error could be caused by an unexpected shutdown or power failure.'
  },
  {
    id: '5',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    level: 'error',
    source: 'Application Hang',
    eventId: 1002,
    taskCategory: 'Application',
    message: 'The program explorer.exe stopped responding',
    computerName: 'WORKSTATION-01',
    user: 'DESKTOP\\User'
  },
  {
    id: '6',
    timestamp: new Date(Date.now() - 1000 * 60 * 35),
    level: 'warning',
    source: 'Security-SPP',
    eventId: 1066,
    taskCategory: 'Security',
    message: 'Windows license will expire in 30 days',
    computerName: 'WORKSTATION-01'
  },
  {
    id: '7',
    timestamp: new Date(Date.now() - 1000 * 60 * 40),
    level: 'information',
    source: 'Microsoft-Windows-WinLogon',
    eventId: 7001,
    taskCategory: 'Logon',
    message: 'User logon notification for Customer Experience Improvement Program',
    computerName: 'WORKSTATION-01',
    user: 'DESKTOP\\User'
  },
  {
    id: '8',
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    level: 'error',
    source: 'DCOM',
    eventId: 10016,
    taskCategory: 'DCOM',
    message: 'The application-specific permission settings do not grant Local Activation permission',
    computerName: 'WORKSTATION-01',
    user: 'NT AUTHORITY\\SYSTEM'
  },
  {
    id: '9',
    timestamp: new Date(Date.now() - 1000 * 60 * 50),
    level: 'warning',
    source: 'DNS Client Events',
    eventId: 1014,
    taskCategory: 'Network',
    message: 'Name resolution for the name dns.msftncsi.com timed out',
    computerName: 'WORKSTATION-01'
  },
  {
    id: '10',
    timestamp: new Date(Date.now() - 1000 * 60 * 55),
    level: 'information',
    source: 'Windows Update Agent',
    eventId: 19,
    taskCategory: 'Update',
    message: 'Windows Update Agent installation succeeded',
    computerName: 'WORKSTATION-01'
  },
  {
    id: '11',
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    level: 'error',
    source: 'Application Error',
    eventId: 1001,
    taskCategory: 'Application',
    message: 'Windows cannot verify the digital signature for this file',
    computerName: 'WORKSTATION-01',
    user: 'DESKTOP\\Admin',
    details: 'The file signature verification failed for C:\\Program Files\\App\\app.exe'
  },
  {
    id: '12',
    timestamp: new Date(Date.now() - 1000 * 60 * 70),
    level: 'critical',
    source: 'bugcheck',
    eventId: 1001,
    taskCategory: 'System',
    message: 'The computer has rebooted from a bugcheck',
    computerName: 'WORKSTATION-01',
    details: 'STOP 0x0000007E (0xFFFFFFFFC0000005, 0xFFFFF80002E8B2A0)'
  },
  {
    id: '13',
    timestamp: new Date(Date.now() - 1000 * 60 * 80),
    level: 'warning',
    source: 'Microsoft-Windows-DistributedCOM',
    eventId: 10010,
    taskCategory: 'DCOM',
    message: 'The server did not register with DCOM within the required timeout',
    computerName: 'WORKSTATION-01'
  },
  {
    id: '14',
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
    level: 'information',
    source: 'Microsoft-Windows-Kernel-General',
    eventId: 1,
    taskCategory: 'System',
    message: 'The system time has changed',
    computerName: 'WORKSTATION-01'
  },
  {
    id: '15',
    timestamp: new Date(Date.now() - 1000 * 60 * 100),
    level: 'error',
    source: 'Service Control Manager',
    eventId: 7031,
    taskCategory: 'Service',
    message: 'The Windows Search service terminated unexpectedly',
    computerName: 'WORKSTATION-01',
    details: 'It has done this 3 time(s). Recovery action will be taken in 30000 milliseconds.'
  }
];

// Mock crash log data
export const mockCrashLogs: CrashLog[] = [
  {
    id: 'c1',
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    processName: 'chrome.exe',
    processId: 4532,
    exceptionCode: '0xc0000005',
    faultingModule: 'chrome.dll',
    faultingModuleVersion: '120.0.6099.129',
    errorOffset: '0x00000000004a7f2c',
    osVersion: '10.0.22621.2861',
    stackTrace: 'chrome.dll+0x4a7f2c\nchrome.dll+0x4a7e8a\nntdll.dll+0x5f2b4'
  },
  {
    id: 'c2',
    timestamp: new Date(Date.now() - 1000 * 60 * 240),
    processName: 'explorer.exe',
    processId: 2148,
    exceptionCode: '0xc0000374',
    faultingModule: 'ntdll.dll',
    faultingModuleVersion: '10.0.22621.2506',
    errorOffset: '0x00000000000ff4ce',
    osVersion: '10.0.22621.2861',
    stackTrace: 'ntdll.dll+0xff4ce\nkernel32.dll+0x12a4d\nexplorer.exe+0x1a2b3'
  },
  {
    id: 'c3',
    timestamp: new Date(Date.now() - 1000 * 60 * 480),
    processName: 'Teams.exe',
    processId: 7892,
    exceptionCode: '0xc0000409',
    faultingModule: 'Teams.exe',
    faultingModuleVersion: '1.6.00.4472',
    errorOffset: '0x0000000002e8b2a0',
    osVersion: '10.0.22621.2861',
    stackTrace: 'Teams.exe+0x2e8b2a0\nmsvcrt.dll+0x2e84a\nkernel32.dll+0x1d5f0'
  },
  {
    id: 'c4',
    timestamp: new Date(Date.now() - 1000 * 60 * 720),
    processName: 'svchost.exe',
    processId: 1024,
    exceptionCode: '0xc0000005',
    faultingModule: 'wuaueng.dll',
    faultingModuleVersion: '10.0.22621.2506',
    errorOffset: '0x00000000000a4b7c',
    osVersion: '10.0.22621.2861',
    stackTrace: 'wuaueng.dll+0xa4b7c\nntdll.dll+0x5f2b4\nkernel32.dll+0x17034'
  },
  {
    id: 'c5',
    timestamp: new Date(Date.now() - 1000 * 60 * 1440),
    processName: 'dwm.exe',
    processId: 1532,
    exceptionCode: '0xc000041d',
    faultingModule: 'dwmcore.dll',
    faultingModuleVersion: '10.0.22621.2715',
    errorOffset: '0x00000000001a3e8c',
    osVersion: '10.0.22621.2861',
    stackTrace: 'dwmcore.dll+0x1a3e8c\ndwmcore.dll+0x1a3d2a\nntdll.dll+0x5f2b4'
  }
];

// Mock system statistics
export const mockSystemStats: SystemStats = {
  totalEvents: 15284,
  errorCount: 342,
  warningCount: 1205,
  informationCount: 13521,
  criticalCount: 16,
  crashCount: 5,
  uptimeHours: 168.5,
  lastCrashTime: new Date(Date.now() - 1000 * 60 * 120)
};

// Mock time series data for charts
export const mockTimeSeriesData: TimeSeriesData[] = Array.from({ length: 24 }, (_, i) => ({
  timestamp: new Date(Date.now() - 1000 * 60 * 60 * (23 - i)),
  errors: Math.floor(Math.random() * 20) + 5,
  warnings: Math.floor(Math.random() * 50) + 10,
  information: Math.floor(Math.random() * 200) + 50,
  critical: Math.floor(Math.random() * 3)
}));
