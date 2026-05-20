import React, { useEffect, useState } from 'react';
import { systemService } from '../services/api';
import { Server, ShieldAlert, Database } from 'lucide-react';

export default function SystemMonitoring() {
  const [metrics, setMetrics] = useState(null);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    const fetchSystemInfo = async () => {
      try {
        const [metricsData, healthData] = await Promise.all([
          systemService.getMetrics(),
          systemService.getHealth()
        ]);
        setMetrics(metricsData);
        setHealth(healthData);
      } catch (err) {
        console.error('Failed to fetch system info');
      }
    };
    fetchSystemInfo();
    const interval = setInterval(fetchSystemInfo, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!metrics || !health) return null;

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Server className="w-5 h-5 text-indigo-400" />
        System Health
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-2 h-2 rounded-full ${health.status === 'UP' ? 'bg-emerald-400' : 'bg-rose-400'}`}></div>
            <span className="text-sm font-medium text-slate-300">API Status</span>
          </div>
          <p className="text-2xl font-bold">{health.status}</p>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-slate-300">Cache Size</span>
          </div>
          <p className="text-2xl font-bold">{metrics.cache.size} items</p>
        </div>

        <div className="col-span-2 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className={`w-4 h-4 ${metrics.circuitBreaker.state === 'CLOSED' ? 'text-emerald-400' : 'text-rose-400'}`} />
              <span className="text-sm font-medium text-slate-300">Circuit Breaker</span>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-slate-700">{metrics.circuitBreaker.state}</span>
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>Failures: {metrics.circuitBreaker.failureCount}</span>
            {metrics.circuitBreaker.state === 'OPEN' && <span>Next Attempt: {new Date(metrics.circuitBreaker.nextAttempt).toLocaleTimeString()}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
