import React, { useEffect, useState } from 'react';
import StatusBadge from '../shared/StatusBadge';

interface AttackEvent {
  id: string;
  timestamp: string;
  severity: 'critical' | 'warning' | 'info';
  source: string;
  target: string;
  type: string;
}

const LiveAttackFeed: React.FC = () => {
  const [events, setEvents] = useState<AttackEvent[]>([]);

  useEffect(() => {
    const initialEvents: AttackEvent[] = [
      { id: '1', timestamp: '12:45:02', severity: 'critical', source: '192.168.1.105', target: 'Internal DB', type: 'SQL Injection' },
      { id: '2', timestamp: '12:44:58', severity: 'warning', source: '45.12.1.4', target: 'Edge Firewall', type: 'Port Scan' },
      { id: '3', timestamp: '12:44:45', severity: 'info', source: '10.0.0.52', target: 'Web Server', type: 'User Login' },
    ];
    setEvents(initialEvents);

    const interval = setInterval(() => {
      const newEvent: AttackEvent = {
        id: Math.random().toString(),
        timestamp: new Date().toLocaleTimeString(),
        severity: ['critical', 'warning', 'info'][Math.floor(Math.random() * 3)] as any,
        source: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.x.x`,
        target: 'System Asset',
        type: ['Brute Force', 'DDoS', 'XSS', 'Unauthorized Access'][Math.floor(Math.random() * 4)],
      };
      setEvents(prev => [newEvent, ...prev].slice(0, 15));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/30">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
          Live Attack Feed
        </h3>
        <span className="text-[10px] text-slate-500 font-mono">v2.4.0-stable</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-slate-900 text-[10px] text-slate-500 uppercase tracking-widest">
            <tr>
              <th className="px-4 py-2 font-medium">Time</th>
              <th className="px-4 py-2 font-medium">Type</th>
              <th className="px-4 py-2 font-medium">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {events.map((event) => (
              <tr key={event.id} className="text-[11px] hover:bg-slate-800/30 transition-colors group">
                <td className="px-4 py-2 font-mono text-slate-500">{event.timestamp}</td>
                <td className="px-4 py-2">
                  <div className="flex flex-col">
                    <span className="text-slate-200 font-medium">{event.type}</span>
                    <StatusBadge status={event.severity} label={event.severity} />
                  </div>
                </td>
                <td className="px-4 py-2 font-mono text-cyan-400/80">{event.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LiveAttackFeed;