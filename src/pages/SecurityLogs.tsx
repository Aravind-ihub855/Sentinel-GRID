import React, { useState } from 'react';
import LogTable from '../components/logs/LogTable';

const MOCK_LOGS = [
  { id: '1', timestamp: '2023-10-27 14:22:01', event: 'Unauthorized Access Attempt', source: '192.168.45.12', user: 'admin_guest', severity: 'critical' as const },
  { id: '2', timestamp: '2023-10-27 14:21:55', event: 'Firewall Rule Modification', source: '10.0.4.22', user: 'net_ops_01', severity: 'warning' as const },
  { id: '3', timestamp: '2023-10-27 14:20:12', event: 'Standard User Login', source: '172.16.5.9', user: 'j_doe', severity: 'info' as const },
  { id: '4', timestamp: '2023-10-27 14:18:44', event: 'Database Connection Timeout', source: '10.0.1.5', user: 'db_svc', severity: 'warning' as const },
  { id: '5', timestamp: '2023-10-27 14:15:30', event: 'System Health Check', source: '127.0.0.1', user: 'system', severity: 'info' as const },
  { id: '6', timestamp: '2023-10-27 14:10:02', event: 'Malware Signature Detected', source: '192.168.1.105', user: 'unknown', severity: 'critical' as const },
];

const SecurityLogs: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [logs, setLogs] = useState(MOCK_LOGS);

  const handleFilter = (lvl: string) => {
    setFilter(lvl);
    if (lvl === 'all') {
      setLogs(MOCK_LOGS);
    } else {
      setLogs(MOCK_LOGS.filter(l => l.severity === lvl));
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Security Logs</h1>
        <p className="text-slate-400 text-sm">Granular telemetry and audit trails</p>
      </header>

      <LogTable logs={logs} onFilter={handleFilter} />
    </div>
  );
};

export default SecurityLogs;