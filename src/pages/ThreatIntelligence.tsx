import React from 'react';
import VulnerabilityGrid from '../components/intel/VulnerabilityGrid';

const ThreatIntelligence: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto w-full space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Threat Intelligence</h1>
        <p className="text-slate-400 text-sm">Global threat landscapes and actor profiling</p>
      </header>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Active Vulnerabilities</h2>
          <button className="text-xs font-bold text-cyan-400 hover:text-cyan-300">Refresh Feed</button>
        </div>
        <VulnerabilityGrid />
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-sm font-bold text-white mb-4">Actor Attribution Heatmap</h3>
          <div className="h-48 bg-slate-950 rounded-lg flex items-center justify-center text-slate-600 border border-slate-800 border-dashed">
            [Heatmap Visualization Component]
          </div>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-sm font-bold text-white mb-4">CVE Trend Analysis</h3>
          <div className="h-48 bg-slate-950 rounded-lg flex items-center justify-center text-slate-600 border border-slate-800 border-dashed">
            [Trending CVEs Component]
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatIntelligence;