import React from 'react';

interface RiskScoreGaugeProps {
  score: number;
}

const RiskScoreGauge: React.FC<RiskScoreGaugeProps> = ({ score }) => {
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (score / 100) * circumference;
  
  let color = 'text-emerald-400';
  if (score > 30) color = 'text-amber-500';
  if (score > 70) color = 'text-rose-500';

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center">
      <h3 className="text-sm font-bold text-white mb-4 self-start">System Risk Score</h3>
      <div className="relative flex items-center justify-center">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-slate-800"
          />
          <circle
            cx="64"
            cy="64"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`${color} transition-all duration-1000 ease-out`}
          />
        </svg>
        <div className="absolute text-center">
          <span className={`text-3xl font-bold ${color}`}>{score}</span>
          <p className="text-[10px] text-slate-500 uppercase font-bold">Risk</p>
        </div>
      </div>
      <div className="mt-6 w-full flex justify-between text-[10px] font-bold text-slate-500">
        <span>SAFE</span>
        <span>DANGER</span>
      </div>
    </div>
  );
};

export default RiskScoreGauge;