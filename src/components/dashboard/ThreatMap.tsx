import React from 'react';
import { motion } from 'framer-motion';

const ThreatMap: React.FC = () => {
  // Mock nodes for the "map"
  const nodes = [
    { id: 1, x: '20%', y: '30%', color: 'bg-rose-500', label: '182.14.x.x' },
    { id: 2, x: '45%', y: '50%', color: 'bg-amber-500', label: '92.11.x.x' },
    { id: 3, x: '75%', y: '25%', color: 'bg-rose-500', label: '45.2.x.x' },
    { id: 4, x: '60%', y: '70%', color: 'bg-cyan-500', label: '12.88.x.x' },
    { id: 5, x: '30%', y: '80%', color: 'bg-rose-500', label: '192.0.x.x' },
  ];

  return (
    <div className="relative w-full h-[400px] bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {/* Simulated grid background */}
        <div className="w-full h-full" style={{ 
          backgroundImage: 'radial-gradient(circle, #334155 1px, transparent 1px)', 
          backgroundSize: '30px 30px' 
        }} />
      </div>

      {/* Mock World Map Outline (Stylized) */}
      <svg className="absolute inset-0 w-full h-full text-slate-700 opacity-30 pointer-events-none" viewBox="0 0 800 400">
        <path d="M150,100 Q200,50 250,100 T350,150 T450,100 T550,150 T700,100" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M100,250 Q150,200 200,250 T300,300 T400,250 T500,300 T600,250" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-sm font-bold text-white">Global Threat Vectors</h3>
        <p className="text-[10px] text-slate-500">Real-time attack origin tracking</p>
      </div>

      {nodes.map((node) => (
        <React.Fragment key={node.id}>
          <motion.div 
            className={`absolute w-3 h-3 rounded-full ${node.color} shadow-[0_0_10px_rgba(255,255,255,0.5)]`}
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ left: node.x, top: node.y }}
          />
          <div className="absolute text-[10px] text-slate-400 font-mono whitespace-nowrap pointer-events-none" style={{ left: `calc(${node.x} + 12px)`, top: `calc(${node.y} - 6px)` }}>
            {node.label}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default ThreatMap;