# Sysinternals Dashboard

An interactive web dashboard for displaying comprehensive system statistics related to event viewers and crash logs, built with the latest modern web technologies.

## Features

### 📊 Real-time Statistics Overview
- **Critical Events**: Real-time monitoring of critical system events
- **Errors**: Tracking and analysis of system errors
- **Warnings**: Warning-level event monitoring
- **Information**: Informational event logs
- **System Crashes**: Comprehensive crash log analysis
- **Total Events**: Overall event statistics with trend indicators

### 📈 Event Timeline Visualization
- 24-hour event distribution chart
- Stacked area chart showing all severity levels
- Color-coded by event type (Critical, Error, Warning, Information)
- Interactive tooltips with detailed breakdowns
- Gradient visualization for better data comprehension

### 🔍 Advanced Event Log Viewer
- **Multi-level Filtering**: Filter by Critical, Error, Warning, or Information levels
- **Real-time Search**: Search logs by message, source, or event ID
- **Expandable Details**: Click any event to view detailed information
- **Color-coded Severity**: Visual distinction between different event types
- **Metadata Display**: Shows event ID, source, computer name, user, timestamp
- **Detailed View**: Additional details for each event when expanded

### 💥 Crash Log Analyzer
- **Crash Statistics**: Total crashes, affected processes, and most affected applications
- **Top Crashing Processes**: Visual breakdown with progress bars
- **Detailed Crash Information**:
  - Exception codes and severity classification
  - Faulting module information
  - Process ID and name
  - Error offsets and timestamps
  - OS and module versions
  - Stack traces for debugging
- **Severity Classification**: Automatic categorization (Critical, High, Medium)

### 🎨 Modern UI/UX Features
- **Dark Theme**: Sleek, professional dark interface optimized for monitoring
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: CSS-based animations for cards and transitions
- **Interactive Elements**: Hover effects, expandable sections, and tooltips
- **Live Status Indicators**: Real-time monitoring badge with pulse animation
- **Color-coded Alerts**: Distinct colors for each severity level
- **Gradient Accents**: Modern gradient text and visual elements

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **UI Library**: React 19.2
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui (Radix UI-based)
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React

## File Structure

```
app/sysinternals-dashboard/
├── page.tsx                           # Main dashboard page
├── components/
│   ├── stats-overview.tsx             # Statistics overview cards
│   ├── event-log-viewer.tsx           # Event log filtering and display
│   ├── crash-log-analyzer.tsx         # Crash log analysis component
│   └── timeline-chart.tsx             # 24-hour timeline visualization

lib/
├── sysinternals-types.ts              # TypeScript type definitions
└── sysinternals-mock-data.ts          # Mock data for demonstration
```

## Accessing the Dashboard

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:3000/sysinternals-dashboard
   ```

## Dashboard Sections

### 1. Statistics Overview
Six key metric cards displaying:
- Critical Events (with trend indicator)
- Errors (with trend indicator)
- Warnings (with trend indicator)
- Information Events (with trend indicator)
- System Crashes
- Total Events

Each card features:
- Icon with colored background
- Numerical value
- Trend comparison (vs last 24h)
- Hover animation effects

### 2. Event Timeline Chart
- Stacked area chart showing event distribution over 24 hours
- Four layers: Critical (red), Errors (orange), Warnings (yellow), Information (blue)
- Interactive tooltips showing exact counts for each hour
- Smooth gradient fills for visual appeal

### 3. Tabbed Content Area

#### Event Logs Tab
- Search bar for filtering events
- Level filter buttons (All, Critical, Error, Warning, Info)
- Scrollable list of events with:
  - Color-coded borders and backgrounds
  - Event level badge
  - Source and Event ID
  - Full message text
  - Timestamp and computer information
  - Expandable details section

#### Crash Logs Tab
- Summary statistics (Total Crashes, Affected Processes, Most Affected)
- Top Crashing Processes visualization
- Detailed crash information cards with:
  - Severity classification
  - Process name and ID
  - Exception codes
  - Module information
  - Expandable stack traces
  - OS and version details

## Filter Options

### Event Log Filters
- **All**: Show all events regardless of level
- **Critical**: Show only critical system events
- **Error**: Show only error-level events
- **Warning**: Show only warnings
- **Information**: Show only informational events

### Search Functionality
Search across:
- Event messages
- Source names
- Event IDs

## Data Types

The dashboard supports the following data structures:

### Event Logs
- Timestamp
- Level (critical, error, warning, information)
- Source
- Event ID
- Task Category
- Message
- Computer Name
- User (optional)
- Details (optional)

### Crash Logs
- Timestamp
- Process Name and ID
- Exception Code
- Faulting Module and Version
- Error Offset
- OS Version
- Stack Trace (optional)
- Crash Dump (optional)

## Future Enhancements

Potential additions for production use:
- Real-time data streaming from Windows Event Viewer API
- Export functionality (CSV, JSON, PDF reports)
- Advanced filtering (date ranges, custom queries)
- Alert configuration and notifications
- Integration with Windows Sysinternals tools
- Historical data analysis and trends
- Performance metrics dashboard
- Network event monitoring
- Security event correlation

## Mock Data

Currently, the dashboard uses mock data for demonstration purposes. In a production environment, you would:

1. Connect to Windows Event Viewer API
2. Parse event logs and crash dumps
3. Stream data in real-time
4. Store historical data for analysis

## Development Notes

- All components are client-side (`'use client'`) for interactivity
- CSS animations are used instead of heavy animation libraries
- Tailwind CSS classes provide consistent styling
- TypeScript ensures type safety throughout
- Responsive design adapts to all screen sizes
- Performance-optimized with React memoization where needed
