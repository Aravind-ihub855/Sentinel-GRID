import React from 'react';
import IncidentTimeline from '../components/response/IncidentTimeline';

const IncidentResponse: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto w-full space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Incident Response</h1>
        <p className="text-slate-400 text-sm">Containment, Eradication, and Recovery workflows</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-6">
            <h3 className="text-sm font-bold text-rose-500 mb-2">Active Breach Alert</h3>
            <p className="text-xs text-rose-200/70 mb-4">Unauthorized encryption activity detected in Segment-7.</p>
            <button className="w-full py-2 bg-rose-500 text-white text-xs font-bold rounded-lg hover:bg-rose-600 transition-colors">
              Execute Isolation Protocol
            </button>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="text-sm font-bold text-white mb-4">Response Templates</h3>
            <div className="space-y-2">
              {['DDoS Mitigation', 'Phishing Containment', 'Brute Force Lockdown', 'Malware Eradication'].map(t => (
                <button key={t} className="w-full text-left px-3 py-2 text-xs text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <IncidentTimeline />
        </div>
      </div>
    </div>
  );
};

export default IncidentResponse;