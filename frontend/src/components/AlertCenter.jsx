import React, { useEffect, useState } from 'react';
import { alertService } from '../services/api';
import { AlertTriangle, Info, CheckCircle2 } from 'lucide-react';

export default function AlertCenter() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const data = await alertService.getAlerts();
        setAlerts(data);
      } catch (err) {
        console.error('Failed to fetch alerts');
      }
    };
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleResolve = async (id) => {
    try {
      await alertService.resolveAlert(id);
      setAlerts(alerts.map(a => a._id === id ? { ...a, resolved: true } : a));
    } catch (err) {
      console.error('Failed to resolve alert');
    }
  };

  const getIcon = (severity) => {
    switch (severity) {
      case 'CRITICAL': return <AlertTriangle className="w-5 h-5 text-rose-400" />;
      case 'WARNING': return <AlertTriangle className="w-5 h-5 text-amber-400" />;
      default: return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-amber-400" />
        Alert Center
      </h2>
      
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700">
        {alerts.length === 0 ? (
          <p className="text-slate-400 text-sm">No recent alerts.</p>
        ) : (
          alerts.map((alert) => (
            <div key={alert._id} className={`p-4 rounded-xl border ${alert.resolved ? 'bg-slate-800/30 border-slate-800' : 'bg-slate-800/80 border-slate-700'} flex items-start gap-3 transition-opacity`}>
              <div className="mt-1">
                {getIcon(alert.severity)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-md mb-1 inline-block ${alert.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400' : alert.severity === 'WARNING' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}>
                    {alert.type}
                  </span>
                  <span className="text-xs text-slate-500">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className={`text-sm ${alert.resolved ? 'text-slate-500' : 'text-slate-200'}`}>{alert.message}</p>
              </div>
              {!alert.resolved && (
                <button onClick={() => handleResolve(alert._id)} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-emerald-400 transition-colors">
                  <CheckCircle2 className="w-5 h-5" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
