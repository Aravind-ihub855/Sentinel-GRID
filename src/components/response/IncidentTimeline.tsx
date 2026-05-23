import React from 'react';
import { CheckCircle2, Clock, AlertCircle, ShieldCheck } from 'lucide-react';

interface TimelineEvent {
  time: string;
  title: string;
  status: 'success' | 'pending' | 'failure' | 'active';
  icon: React.ReactNode;
}

const TimelineEvent: React.FC<{ event: TimelineEvent; isLast?: boolean }> = ({ event, isLast }) => {
  const statusColors = {
    success: 'text-emerald-400',
    pending: 'text-amber-500',
    failure: 'text-rose-500',
    active: 'text-cyan-400',
  };

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-900 border border-slate-800 ${statusColors[event.status]}`}>
          {event.icon}
        </div>
        {!isLast && <div className="w-px flex-1 bg-slate-800 my-2" />}
      </div>
      <div className="pb-8">
        <span className="text-[10px] font-mono text-slate-500 uppercase">{event.time}</span>
        <h4 className="text-sm font-semibold text-slate-200 mt-0.5">{event.title}</h4>
        <p className="text-xs text-slate-500 mt-1">Automated response procedure triggered.</p>
      </div>
    </div>
  );
};

const IncidentTimeline: React.FC = () => {
  const events: TimelineEvent[] = [
    { time: '14:22:01', title: 'Detection: Unusual Outbound Traffic', status: 'success', icon: <AlertCircle className="w-4 h-4" /> },
    { time: '14:22:15', title: 'Isolation: Affected Segment 4', status: 'success', icon: <ShieldCheck className="w-4 h-4" /> },
    { time: '14:23:00', title: 'Analysis: Payload Forensics', status: 'active', icon: <Clock className="w-4 h-4 animate-spin" /> },
    { time: '14:25:00', title: 'Mitigation: Patch Deployment', status: 'pending', icon: <CheckCircle2 className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 h-full">
      <h3 className="text-sm font-bold text-white mb-8">Incident Lifecycle</h3>
      <div className="max-w-md">
        {events.map((event, i) => (
          <TimelineEvent key={i} event={event} isLast={i === events.length - 1} />
        ))}
      </div>
    </div>
  );
};

export default IncidentTimeline;