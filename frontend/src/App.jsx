import React from 'react';
import LiveWeather from './components/LiveWeather';
import DeviceMonitoring from './components/DeviceMonitoring';
import AlertCenter from './components/AlertCenter';
import AnalyticsChart from './components/AnalyticsChart';
import SystemMonitoring from './components/SystemMonitoring';
import { Activity } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex items-center justify-between py-4 border-b border-slate-800 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/20 border border-indigo-500/50 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">WeatherPulse</h1>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Intelligent Automation & Monitoring Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium text-slate-400">System Online</span>
          </div>
        </header>

        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <LiveWeather />
          </div>
          <div className="lg:col-span-1">
            <SystemMonitoring />
          </div>
        </div>

        {/* Middle Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <AnalyticsChart />
            <DeviceMonitoring />
          </div>
          <div className="lg:col-span-1">
            <AlertCenter />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
