import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShieldAlert, Globe, Activity, Settings, Lock, Zap } from 'lucide-react';

const Sidebar: React.FC = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: ShieldAlert, label: 'Security Logs', path: '/logs' },
    { icon: Globe, label: 'Threat Intel', path: '/intel' },
    { icon: Activity, label: 'Incident Response', path: '/response' },
  ];

  const navClass = ({ isActive }: { isActive: boolean }) => 
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
      isActive 
        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'
    }`;

  return (
    <aside className="w-64 h-screen bg-slate-950 border-r border-slate-800 flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
          <Lock className="text-slate-950 w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tighter text-white">SENTINEL<span className="text-cyan-400">GRID</span></span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-4">Main Command</div>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={navClass}>
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'group-hover:text-slate-100'}`} />
                <span className="font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold text-slate-300">System Health</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full w-[94%]"></div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">94% capacity operational</p>
        </div>
        <div className="mt-4 flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-slate-200 truncate">Admin_User_01</p>
            <p className="text-[10px] text-slate-500 truncate">level_4_access</p>
          </div>
          <Settings className="w-4 h-4 text-slate-500 cursor-pointer hover:text-white" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;