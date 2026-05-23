import React from 'react';
import StatusBadge from '../shared/StatusBadge';

interface LogEntry {
  id: string;
  timestamp: string;
  event: string;
  source: string;
  user: string;
  severity: 'critical' | 'warning' | 'info';
}

interface LogTableProps {
  logs: LogEntry[];
  onFilter: (severity: string) => void;
}

const LogTable: React.FC<LogTableProps> = ({ logs, onFilter }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/30">
        <h3 className="text-sm font-bold text-white">Security Event Log</h3>
        <div className="flex gap-2">
          {['all', 'critical', 'warning', 'info'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => onFilter(lvl)}
              className="px-3 py-1 rounded text-[10px] font-bold uppercase text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-all"
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="text-[10px] text-slate-500 uppercase tracking-wider bg-slate-950/50">
            <tr>
              <th className="px-6 py-3 font-medium">Timestamp</th>
              <th className="px-6 py-3 font-medium">Event</th>
              <th className="px-6 py-3 font-medium">Source</th>
              <th className="px-6 py-3 font-medium">User</th>
              <th className="px-6 py-3 font-medium">Severity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {logs.map((log) => (
              <tr key={log.id} className="text-xs font-mono text-slate-300 hover:bg-slate-800/40 transition-colors">
                <td className="px-6 py-3 text-slate-500 whitespace-nowrap">{log.timestamp}</td>
                <td className="px-6 py-3 text-slate-200 whitespace-nowrap">{log.event}</td>
                <td className="px-6 py-3 text-cyan-400/70">{log.source}</td>
                <td className="px-6 py-3 text-slate-400">{log.user}</td>
                <td className="px-6 py-3">
                  <StatusBadge status={log.severity} label={log.severity} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogTable;