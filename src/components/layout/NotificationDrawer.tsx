import React from 'react';
import { X, Bell, CheckCircle2 } from 'lucide-react';
import StatusBadge from '../shared/StatusBadge';

interface Notification {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  time: string;
  desc: string;
}

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  onAcknowledge: (id: string) => void;
}

const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose, notifications, onAcknowledge }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">Active Alerts</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-2">
              <CheckCircle2 className="w-12 h-12 opacity-20" />
              <p className="text-sm">No pending alerts</p>
            </div>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 space-y-3 group hover:border-slate-700 transition-colors">
                <div className="flex items-start justify-between">
                  <StatusBadge 
                    status={n.type === 'critical' ? 'critical' : n.type === 'warning' ? 'warning' : 'info'} 
                    label={n.type} 
                  />
                  <span className="text-[10px] text-slate-500">{n.time}</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">{n.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{n.desc}</p>
                </div>
                <button 
                  onClick={() => onAcknowledge(n.id)}
                  className="w-full py-2 rounded-lg bg-slate-800 hover:bg-cyan-500/10 hover:text-cyan-400 hover:border-cyan-500/30 border border-transparent text-xs font-medium transition-all"
                >
                  Acknowledge
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationDrawer;