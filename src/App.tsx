import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import NotificationDrawer from './components/layout/NotificationDrawer';

import Dashboard from './pages/Dashboard';
import SecurityLogs from './pages/SecurityLogs';
import ThreatIntelligence from './pages/ThreatIntelligence';
import IncidentResponse from './pages/IncidentResponse';

interface Notification {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  time: string;
  desc: string;
}

const App: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', type: 'critical', title: 'Ransomware Signature', time: '2m ago', desc: 'Pattern matches LockBit 3.0 signature on Host-99.' },
    { id: '2', type: 'warning', title: 'Anomalous SSH Login', time: '15m ago', desc: 'Multiple failed attempts from unknown IP: 185.22.x.x' },
    { id: '3', type: 'info', title: 'System Update', time: '1h ago', desc: 'Security patch v12.4 applied successfully.' },
  ]);

  const acknowledgeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-950 text-slate-200 font-sans">
        <Sidebar />
        
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Navbar onNotificationClick={() => setIsDrawerOpen(true)} />
          
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/logs" element={<SecurityLogs />} />
                <Route path="/intel" element={<ThreatIntelligence />} />
                <Route path="/response" element={<IncidentResponse />} />
              </Routes>
            </div>
          </div>
        </main>

        <NotificationDrawer 
          isOpen={isDrawerOpen} 
          onClose={() => setIsDrawerOpen(false)} 
          notifications={notifications}
          onAcknowledge={acknowledgeNotification}
        />
      </div>
    </BrowserRouter>
  );
};

export default App;