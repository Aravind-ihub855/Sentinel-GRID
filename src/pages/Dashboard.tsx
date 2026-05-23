import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ThreatMap from '../components/dashboard/ThreatMap';
import LiveAttackFeed from '../components/dashboard/LiveAttackFeed';
import RiskScoreGauge from '../components/dashboard/RiskScoreGauge';
import AnalyticsChart from '../components/dashboard/AnalyticsChart';

const Dashboard: React.FC = () => {
  const [riskScore, setRiskScore] = useState(42);

  useEffect(() => {
    const interval = setInterval(() => {
      setRiskScore(prev => {
        const change = Math.floor(Math.random() * 5) - 2;
        return Math.max(10, Math.min(95, prev + change));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto w-full space-y-6"
    >
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Command Dashboard</h1>
          <p className="text-slate-400 text-sm">System overview and active threat monitoring</p>
        </div>
        <div className="flex items-center gap-4 bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-lg">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Node Status:</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-emerald-400">Operational</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-8">
          <ThreatMap />
        </div>
        <div className="col-span-12 lg:col-span-4">
          <LiveAttackFeed />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1">
          <RiskScoreGauge score={riskScore} />
        </div>
        <div className="md:col-span-2">
          <AnalyticsChart />
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;