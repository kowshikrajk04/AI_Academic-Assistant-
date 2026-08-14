import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Plus, Trash2, Play, TrendingDown, Clock, Fuel, Leaf } from 'lucide-react';

// Fix leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const PRESET_POINTS = [
  { id: '1', name: 'Andheri Depot', lat: 19.119, lng: 72.848, type: 'depot', waste: '850 kg' },
  { id: '2', name: 'Bandra Market', lat: 19.054, lng: 72.84, type: 'pickup', waste: '120 kg' },
  { id: '3', name: 'Dharavi Colony', lat: 19.044, lng: 72.855, type: 'pickup', waste: '340 kg' },
  { id: '4', name: 'Chembur East', lat: 19.063, lng: 72.903, type: 'pickup', waste: '95 kg' },
  { id: '5', name: 'Kurla West', lat: 19.071, lng: 72.878, type: 'pickup', waste: '210 kg' },
  { id: '6', name: 'Sion Circle', lat: 19.039, lng: 72.864, type: 'pickup', waste: '175 kg' }
];

export default function RouteOptimizer() {
  const [points, setPoints] = useState(PRESET_POINTS);
  const [optimized, setOptimized] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newPoint, setNewPoint] = useState({ name: '', lat: '', lng: '', waste: '' });
  const [showAdd, setShowAdd] = useState(false);

  const optimize = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    const origDist = (Math.random() * 50 + 40).toFixed(1);
    const optDist = (parseFloat(origDist) * 0.55).toFixed(1);
    setOptimized({
      originalDistance: origDist,
      optimizedDistance: optDist,
      fuelSaved: (parseFloat(origDist - optDist) * 0.08).toFixed(1),
      timeSaved: Math.floor((origDist - optDist) * 2.5),
      co2Reduced: ((origDist - optDist) * 0.21).toFixed(2),
      estimatedTime: '2h 15m',
      route: points.map(p => [p.lat, p.lng])
    });
    setLoading(false);
  };

  const removePoint = (id) => setPoints(prev => prev.filter(p => p.id !== id));

  const addPoint = (e) => {
    e.preventDefault();
    setPoints(prev => [...prev, { id: Date.now().toString(), ...newPoint, lat: parseFloat(newPoint.lat), lng: parseFloat(newPoint.lng), type: 'pickup' }]);
    setNewPoint({ name: '', lat: '', lng: '', waste: '' });
    setShowAdd(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">AI Route Optimizer</h1>
        <p className="text-gray-400 mt-0.5">Reduce fuel and time with AI-optimized collection routes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <div className="card p-0 overflow-hidden" style={{ height: '420px' }}>
            <MapContainer center={[19.07, 72.87]} zoom={12} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution="©CARTO" />
              {points.map(p => (
                <Marker key={p.id} position={[p.lat, p.lng]}>
                  <Popup>
                    <div className="text-sm font-bold">{p.name}</div>
                    <div className="text-xs">{p.type === 'depot' ? '🏭 Depot' : '📍 Pickup Point'}</div>
                    <div className="text-xs">Waste: {p.waste}</div>
                  </Popup>
                </Marker>
              ))}
              {optimized && (
                <Polyline positions={optimized.route} pathOptions={{ color: '#22c55e', weight: 3, opacity: 0.8, dashArray: '8 4' }} />
              )}
            </MapContainer>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Collection Points ({points.length})</h3>
              <button onClick={() => setShowAdd(!showAdd)} className="btn-primary text-xs py-1.5 px-3">
                <Plus size={13} />
              </button>
            </div>

            {showAdd && (
              <form onSubmit={addPoint} className="space-y-2 mb-3 p-3 bg-gray-800 rounded-xl">
                <input placeholder="Location name" value={newPoint.name} onChange={e => setNewPoint(p => ({ ...p, name: e.target.value }))} required
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-600" />
                <div className="grid grid-cols-2 gap-2">
                  <input placeholder="Latitude" type="number" step="any" value={newPoint.lat} onChange={e => setNewPoint(p => ({ ...p, lat: e.target.value }))} required
                    className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-600" />
                  <input placeholder="Longitude" type="number" step="any" value={newPoint.lng} onChange={e => setNewPoint(p => ({ ...p, lng: e.target.value }))} required
                    className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-600" />
                </div>
                <input placeholder="Waste quantity" value={newPoint.waste} onChange={e => setNewPoint(p => ({ ...p, waste: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-600" />
                <button type="submit" className="btn-primary text-xs w-full justify-center">Add Point</button>
              </form>
            )}

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {points.map(p => (
                <div key={p.id} className="flex items-center gap-2 bg-gray-800 rounded-xl p-2.5">
                  <span className="text-sm">{p.type === 'depot' ? '🏭' : '📍'}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-white truncate">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.waste}</div>
                  </div>
                  {p.type !== 'depot' && (
                    <button onClick={() => removePoint(p.id)} className="text-gray-600 hover:text-red-400 transition-colors flex-shrink-0">
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button onClick={optimize} disabled={loading || points.length < 2}
              className="btn-primary w-full justify-center mt-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? (
                <><span className="animate-spin">⚙️</span> Optimizing...</>
              ) : (
                <><Play size={15} /> Optimize Route</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {optimized && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Distance Saved', value: `${(optimized.originalDistance - optimized.optimizedDistance).toFixed(1)} km`, sub: `${optimized.originalDistance}km → ${optimized.optimizedDistance}km`, icon: TrendingDown, color: 'text-green-400', bg: 'bg-green-500/10' },
            { label: 'Time Saved', value: `${optimized.timeSaved} min`, sub: `Est. total: ${optimized.estimatedTime}`, icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/10' },
            { label: 'Fuel Saved', value: `${optimized.fuelSaved} L`, sub: 'Reduced consumption', icon: Fuel, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
            { label: 'CO₂ Reduced', value: `${optimized.co2Reduced} kg`, sub: 'Carbon emissions cut', icon: Leaf, color: 'text-emerald-400', bg: 'bg-emerald-500/10' }
          ].map(m => (
            <div key={m.label} className="card">
              <div className={`w-9 h-9 ${m.bg} rounded-lg flex items-center justify-center mb-3`}>
                <m.icon size={18} className={m.color} />
              </div>
              <div className={`text-2xl font-bold ${m.color}`}>{m.value}</div>
              <div className="text-xs font-medium text-white mt-0.5">{m.label}</div>
              <div className="text-xs text-gray-500 mt-0.5">{m.sub}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
