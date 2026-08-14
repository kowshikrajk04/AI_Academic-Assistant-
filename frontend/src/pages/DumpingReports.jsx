import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Camera, Upload, AlertTriangle, MapPin, CheckCircle, TrendingUp, Loader } from 'lucide-react';

const SEVERITY_CONFIG = {
  critical: { color: '#ef4444', radius: 22, label: 'CRITICAL', fill: 'rgba(239,68,68,0.3)' },
  high: { color: '#f97316', radius: 16, label: 'HIGH', fill: 'rgba(249,115,22,0.25)' },
  medium: { color: '#eab308', radius: 12, label: 'MEDIUM', fill: 'rgba(234,179,8,0.2)' },
  low: { color: '#22c55e', radius: 8, label: 'LOW', fill: 'rgba(34,197,94,0.2)' }
};

const HOTSPOTS = [
  { id: '1', lat: 19.076, lng: 72.877, severity: 'critical', location: 'Mithi River Bank', riskScore: 95, status: 'active', reports: 24, waterProximity: '0m', population: 45000 },
  { id: '2', lat: 19.032, lng: 72.855, severity: 'high', location: 'Dharavi Nullah', riskScore: 72, status: 'active', reports: 18, waterProximity: '50m', population: 12000 },
  { id: '3', lat: 19.121, lng: 72.907, severity: 'medium', location: 'Thane Creek Shore', riskScore: 48, status: 'monitoring', reports: 11, waterProximity: '100m', population: 8000 },
  { id: '4', lat: 19.055, lng: 72.919, severity: 'low', location: 'Chembur Pond Area', riskScore: 22, status: 'resolved', reports: 6, waterProximity: '200m', population: 3000 },
  { id: '5', lat: 18.961, lng: 72.819, severity: 'high', location: 'Ulhas River Delta', riskScore: 68, status: 'active', reports: 15, waterProximity: '30m', population: 9500 },
  { id: '6', lat: 19.183, lng: 72.962, severity: 'critical', location: 'Vasai Creek', riskScore: 91, status: 'active', reports: 29, waterProximity: '0m', population: 35000 },
  { id: '7', lat: 19.217, lng: 72.978, severity: 'medium', location: 'Virar Lake Shore', riskScore: 44, status: 'monitoring', reports: 8, waterProximity: '150m', population: 5000 },
  { id: '8', lat: 18.928, lng: 72.831, severity: 'low', location: 'Navi Mumbai Wetland', riskScore: 19, status: 'resolved', reports: 4, waterProximity: '300m', population: 1500 }
];

export default function DumpingReports() {
  const [reports, setReports] = useState(HOTSPOTS);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [form, setForm] = useState({ location: '', description: '', lat: '', lng: '' });
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [mapLoaded, setMapLoaded] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    const severities = ['low', 'medium', 'high', 'critical'];
    const sev = severities[Math.floor(Math.random() * severities.length)];
    const conf = SEVERITY_CONFIG[sev];
    const newReport = {
      id: Date.now().toString(),
      lat: parseFloat(form.lat) || 19.07 + (Math.random() - 0.5) * 0.15,
      lng: parseFloat(form.lng) || 72.87 + (Math.random() - 0.5) * 0.15,
      severity: sev,
      location: form.location || 'Reported Location',
      riskScore: conf.radius * 4,
      status: 'pending',
      reports: 1,
      waterProximity: Math.floor(Math.random() * 400) + 'm',
      population: Math.floor(Math.random() * 5000) + 100,
      description: form.description
    };
    setReports(prev => [newReport, ...prev]);
    setSubmitted(newReport);
    setForm({ location: '', description: '', lat: '', lng: '' });
    setSubmitting(false);
  };

  const filtered = filterSeverity === 'all' ? reports : reports.filter(r => r.severity === filterSeverity);
  const sorted = [...filtered].sort((a, b) => b.riskScore - a.riskScore);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Illegal Dumping Detection</h1>
        <p className="text-gray-400 mt-0.5">AI-powered waste accumulation monitoring and hotspot prediction</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Critical Sites', value: reports.filter(r => r.severity === 'critical').length, color: 'text-red-400', bg: 'bg-red-500/10' },
          { label: 'High Risk', value: reports.filter(r => r.severity === 'high').length, color: 'text-orange-400', bg: 'bg-orange-500/10' },
          { label: 'Under Monitor', value: reports.filter(r => r.severity === 'medium').length, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
          { label: 'Resolved', value: reports.filter(r => r.status === 'resolved').length, color: 'text-green-400', bg: 'bg-green-500/10' }
        ].map(s => (
          <div key={s.label} className={`card ${s.bg} border-0`}>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <div className="card p-0 overflow-hidden" style={{ height: '420px' }}>
            <div className="absolute top-3 left-3 z-[1000] bg-gray-900/90 backdrop-blur rounded-xl p-2 border border-gray-700">
              <div className="flex flex-col gap-1.5">
                {Object.entries(SEVERITY_CONFIG).map(([sev, cfg]) => (
                  <div key={sev} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cfg.color }} />
                    <span className="text-gray-300 capitalize">{sev}</span>
                  </div>
                ))}
              </div>
            </div>
            <MapContainer center={[19.076, 72.877]} zoom={11} style={{ height: '100%', width: '100%' }} zoomControl={false}>
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution="©CARTO"
              />
              {reports.map(r => {
                const cfg = SEVERITY_CONFIG[r.severity];
                return (
                  <CircleMarker
                    key={r.id}
                    center={[r.lat, r.lng]}
                    radius={cfg.radius}
                    pathOptions={{ color: cfg.color, fillColor: cfg.color, fillOpacity: 0.4, weight: 2 }}
                  >
                    <Popup>
                      <div className="text-sm font-bold">{r.location}</div>
                      <div className="text-xs mt-1">Severity: <b style={{ color: cfg.color }}>{r.severity.toUpperCase()}</b></div>
                      <div className="text-xs">Risk Score: {r.riskScore}/100</div>
                      <div className="text-xs">Reports: {r.reports}</div>
                      <div className="text-xs">Water Proximity: {r.waterProximity}</div>
                      <div className="text-xs">Population at Risk: {r.population?.toLocaleString()}</div>
                    </Popup>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          </div>
        </div>

        {/* Report Form */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <AlertTriangle size={16} className="text-orange-400" /> Report Illegal Dumping
            </h3>
            {submitted ? (
              <div className="text-center py-4 space-y-2">
                <CheckCircle size={32} className="text-green-400 mx-auto" />
                <p className="text-green-400 font-medium text-sm">Report Submitted!</p>
                <div className={`badge severity-${submitted.severity} mx-auto`}>Severity: {submitted.severity.toUpperCase()}</div>
                <p className="text-xs text-gray-400">+100 Green Points earned</p>
                <button onClick={() => setSubmitted(null)} className="btn-secondary text-xs mt-2">Submit Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="Location / Landmark"
                  value={form.location}
                  onChange={e => setForm(p => ({ ...p, location: e.target.value }))}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                  required
                />
                <textarea
                  placeholder="Describe the waste (type, volume, source)..."
                  value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  rows={3}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none resize-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input type="number" step="any" placeholder="Latitude" value={form.lat} onChange={e => setForm(p => ({ ...p, lat: e.target.value }))}
                    className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none" />
                  <input type="number" step="any" placeholder="Longitude" value={form.lng} onChange={e => setForm(p => ({ ...p, lng: e.target.value }))}
                    className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none" />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full justify-center text-sm">
                  {submitting ? <><Loader size={15} className="animate-spin" /> Analyzing...</> : <><MapPin size={15} /> Submit Report</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Hotspot Rankings */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <TrendingUp size={16} className="text-red-400" /> Cleanup Priority Rankings
          </h2>
          <div className="flex gap-2">
            {['all', 'critical', 'high', 'medium', 'low'].map(s => (
              <button key={s} onClick={() => setFilterSeverity(s)}
                className={`px-2.5 py-1 rounded-lg text-xs transition-colors ${filterSeverity === s ? 'bg-green-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          {sorted.map((r, i) => (
            <div key={r.id} className="flex items-center gap-3 p-3 bg-gray-800 rounded-xl hover:bg-gray-750 transition-colors">
              <span className="text-lg font-black text-gray-600 w-6 text-center">#{i + 1}</span>
              <div className={`w-3 h-3 rounded-full flex-shrink-0`} style={{ backgroundColor: SEVERITY_CONFIG[r.severity]?.color }} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white truncate">{r.location}</div>
                <div className="text-xs text-gray-500">💧 {r.waterProximity} from water · 👥 {r.population?.toLocaleString()} at risk · {r.reports} reports</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={`badge severity-${r.severity}`}>{r.severity.toUpperCase()}</div>
                <div className="text-xs text-gray-500 mt-1">Risk: {r.riskScore}/100</div>
              </div>
              <span className={`badge text-xs ${r.status === 'active' ? 'bg-red-500/20 text-red-400' : r.status === 'monitoring' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
