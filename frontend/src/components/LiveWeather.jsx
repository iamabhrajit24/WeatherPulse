import React, { useEffect, useState } from 'react';
import { Cloud, Droplets, Wind, Thermometer, MapPin } from 'lucide-react';
import { weatherService } from '../services/api';

export default function LiveWeather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const data = await weatherService.getCurrent();
        setWeather(data);
      } catch (err) {
        console.error('Failed to fetch weather');
      }
    };
    fetchWeather();
    const interval = setInterval(fetchWeather, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, []);

  if (!weather) return <div className="p-6 bg-slate-900 rounded-xl animate-pulse h-40"></div>;

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-colors">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <MapPin className="w-5 h-5 text-indigo-400" />
          {weather.city}
        </h2>
        <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full">Live</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-800/50 flex flex-col items-center justify-center">
          <Thermometer className="w-8 h-8 text-rose-400 mb-2" />
          <span className="text-2xl font-bold">{weather.temperature.toFixed(1)}°C</span>
          <span className="text-xs text-slate-400">Temperature</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-800/50 flex flex-col items-center justify-center">
          <Droplets className="w-8 h-8 text-blue-400 mb-2" />
          <span className="text-2xl font-bold">{weather.humidity}%</span>
          <span className="text-xs text-slate-400">Humidity</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-800/50 flex flex-col items-center justify-center">
          <Wind className="w-8 h-8 text-teal-400 mb-2" />
          <span className="text-2xl font-bold">{weather.windSpeed} m/s</span>
          <span className="text-xs text-slate-400">Wind</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-800/50 flex flex-col items-center justify-center">
          <Cloud className="w-8 h-8 text-slate-400 mb-2" />
          <span className="text-xl font-bold truncate w-full text-center">{weather.weatherCondition}</span>
          <span className="text-xs text-slate-400">Condition</span>
        </div>
      </div>
    </div>
  );
}
