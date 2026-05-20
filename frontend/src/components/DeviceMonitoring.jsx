import React, { useEffect, useState } from 'react';
import { deviceService } from '../services/api';
import { Cpu, Power, PowerOff } from 'lucide-react';

export default function DeviceMonitoring() {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const data = await deviceService.getStates();
        setDevices(data);
      } catch (err) {
        console.error('Failed to fetch devices');
      }
    };
    fetchDevices();
    const interval = setInterval(fetchDevices, 10000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (state) => {
    switch (state) {
      case 'ACTIVE': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'INACTIVE': return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
      case 'SUSPENDED': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Cpu className="w-5 h-5 text-indigo-400" />
        Device Fleet Status
      </h2>
      
      <div className="space-y-3">
        {devices.length === 0 ? (
          <p className="text-slate-400 text-sm">No devices tracked yet.</p>
        ) : (
          devices.map((device) => (
            <div key={device._id} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg border ${getStatusColor(device.state)}`}>
                  {device.state === 'ACTIVE' ? <Power className="w-4 h-4" /> : <PowerOff className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className="font-medium text-slate-200 capitalize">{device.deviceId.replace('_', ' ')}</h3>
                  <p className="text-xs text-slate-500">Updated: {new Date(device.lastUpdated).toLocaleTimeString()}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(device.state)}`}>
                {device.state}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
