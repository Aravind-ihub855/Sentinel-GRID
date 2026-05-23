import React from 'react';
import { AlertTriangle, Info, ChevronRight } from 'lucide-react';
import StatusBadge from '../shared/StatusBadge';

interface IntelligenceCardProps {
  title: string;
  description: string;
  actor: string;
  confidence: number;
  severity: 'critical' | 'warning' | 'info';
}

const IntelligenceCard: React.FC<IntelligenceCardProps> = ({ title, description, actor, confidence, severity }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:shadow-[0_0_20px_rgba(34,211,238,0.05)] transition-all duration-200 flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <StatusBadge status={severity} label={severity} />
        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
          {severity === 'critical' ? <AlertTriangle className="w-4 h-4 text-rose-500" /> : <Info className="w-4 h-4 text-cyan-400" />}
        </div>
      </div>
      
      <h3 className="text-base font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-400 line-clamp-3 flex-1">{description}</p>
      
      <div className="mt-6 pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] text-slate-500 uppercase font-bold">Threat Actor</span>
          <span className="text-xs font-mono text-cyan-400">{actor}</span>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase">
            <span>Confidence</span>
            <span>{confidence}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div 
              className="bg-cyan-500 h-full transition-all duration-1000" 
              style={{ width: `${confidence}%` }}
            />
          </div>
        </div>
      </div>
      
      <button className="mt-4 w-full flex items-center justify-center gap-2 text-xs font-bold text-slate-400 hover:text-white py-2">
        View Full Intel <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default IntelligenceCard;