import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Minus, Leaf } from 'lucide-react';

const FORECASTS = [
  { product: 'Polyester Fiber', plastic: 'PET', demand: 92, trend: 'up', price: '₹85/kg', change: '+12%', carbonSaving: 4.2 },
  { product: 'Recycled PET Bottles', plastic: 'PET', demand: 78, trend: 'up', price: '₹42/kg', change: '+8%', carbonSaving: 2.1 },
  { product: 'HDPE Pipes', plastic: 'HDPE', demand: 85, trend: 'stable', price: '₹55/kg', change: '+2%', carbonSaving: 1.8 },
  { product: 'PP Granules', plastic: 'PP', demand: 71, trend: 'up', price: '₹48/kg', change: '+15%', carbonSaving: 1.9 },
  { product: 'Recycled Bags', plastic: 'LDPE', demand: 88, trend: 'up', price: '₹62/kg', change: '+20%', carbonSaving: 1.6 },
  { product: 'Carpet Fiber', plastic: 'PET', demand: 65, trend: 'stable', price: '₹38/kg', change: '+3%', carbonSaving: 3.0 },
  { product: 'PVC Pipes', plastic: 'PVC', demand: 58, trend: 'down', price: '₹35/kg', change: '-5%', carbonSaving: 3.2 },
  { product: 'LDPE Film', plastic: 'LDPE', demand: 74, trend: 'up', price: '₹40/kg', change: '+9%', carbonSaving: 1.6 }
];

const PRICE_TREND = [
  { month: 'Jan', PET: 15, HDPE: 20, PP: 17, LDPE: 13 },
  { month: 'Feb', PET: 16, HDPE: 21, PP: 18, LDPE: 13 },
  { month: 'Mar', PET: 17, HDPE: 21, PP: 19, LDPE: 14 },
  { month: 'Apr', PET: 16, HDPE: 22, PP: 20, LDPE: 14 },
  { month: 'May', PET: 18, HDPE: 23, PP: 21, LDPE: 15 },
  { month: 'Jun', PET: 20, HDPE: 24, PP: 22, LDPE: 15 },
  { month: 'Jul', PET: 21, HDPE: 25, PP: 23, LDPE: 16 },
  { month: 'Aug', PET: 22, HDPE: 25, PP: 24, LDPE: 16 },
  { month: 'Sep', PET: 23, HDPE: 26, PP: 24, LDPE: 17 },
  { month: 'Oct', PET: 24, HDPE: 27, PP: 25, LDPE: 18 },
  { month: 'Nov', PET: 25, HDPE: 28, PP: 26, LDPE: 18 },
  { month: 'Dec', PET: 26, HDPE: 29, PP: 27, LDPE: 19 }
];

const RADAR_DATA = [
  { metric: 'PET', value: 92 }, { metric: 'HDPE', value: 85 },
  { metric: 'PP', value: 71 }, { metric: 'LDPE', value: 74 },
  { metric: 'PVC', value: 58 }, { metric: 'PS', value: 42 }
];

const TrendIcon = ({ trend }) => {
  if (trend === 'up') return <TrendingUp size={14} className="text-green-400" />;
  if (trend === 'down') return <TrendingDown size={14} className="text-red-400" />;
  return <Minus size={14} className="text-yellow-400" />;
};

export default function Forecast() {
  const [activeChart, setActiveChart] = useState('demand');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">AI Market Forecast</h1>
        <p className="text-gray-400 mt-0.5">Demand prediction, price trends, and carbon impact analysis</p>
      </div>

      {/* Demand Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {FORECASTS.filter(f => f.trend === 'up').slice(0, 4).map(f => (
          <div key={f.product} className="card border-green-700/20 hover:border-green-600/40 transition-colors">
            <div className="flex items-center gap-1.5 mb-2">
              <TrendIcon trend={f.trend} />
              <span className="text-xs text-green-400 font-medium">{f.change}</span>
            </div>
            <div className="text-lg font-bold text-white">{f.price}</div>
            <div className="text-xs text-gray-400 mt-0.5">{f.product}</div>
            <div className="mt-2 h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: `${f.demand}%` }} />
            </div>
            <div className="text-xs text-gray-500 mt-1">Demand: {f.demand}/100</div>
          </div>
        ))}
      </div>

      {/* Chart Toggle */}
      <div className="flex gap-1 bg-gray-900 border border-gray-800 rounded-xl p-1 w-fit">
        {[['demand', 'Demand Score'], ['price', 'Price Trends'], ['carbon', 'Carbon Savings']].map(([id, label]) => (
          <button key={id} onClick={() => setActiveChart(id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeChart === id ? 'bg-green-600 text-white' : 'text-gray-400 hover:text-white'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* Charts */}
      {activeChart === 'demand' && (
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Product Demand Index (AI Forecast)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={FORECASTS} margin={{ top: 5, right: 10, left: -20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="product" tick={{ fill: '#6b7280', fontSize: 10 }} angle={-30} textAnchor="end" />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
              <Bar dataKey="demand" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeChart === 'price' && (
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Market Price Trends (₹/kg) — 2024</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={PRICE_TREND} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }} />
              <Line type="monotone" dataKey="PET" stroke="#3B82F6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="HDPE" stroke="#10B981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="PP" stroke="#EC4899" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="LDPE" stroke="#8B5CF6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeChart === 'carbon' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-300 mb-4">CO₂ Savings by Product (kg/kg recycled)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={FORECASTS} margin={{ top: 5, right: 10, left: -20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="product" tick={{ fill: '#6b7280', fontSize: 10 }} angle={-30} textAnchor="end" />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="carbonSaving" fill="#10b981" radius={[6, 6, 0, 0]} name="CO₂ Saved (kg)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-300 mb-4">Recycling Potential by Type</h3>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="#1f2937" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <PolarRadiusAxis tick={{ fill: '#6b7280', fontSize: 10 }} domain={[0, 100]} />
                <Radar name="Demand" dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Full Table */}
      <div className="card">
        <h3 className="text-sm font-semibold text-gray-300 mb-4">Full Market Intelligence Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-gray-800">
                <th className="text-left pb-3 font-medium">Product</th>
                <th className="text-left pb-3 font-medium">Plastic</th>
                <th className="text-left pb-3 font-medium">Demand</th>
                <th className="text-left pb-3 font-medium">Price</th>
                <th className="text-left pb-3 font-medium">Trend</th>
                <th className="text-left pb-3 font-medium">CO₂ Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {FORECASTS.map(f => (
                <tr key={f.product} className="hover:bg-gray-800/50 transition-colors">
                  <td className="py-3 font-medium text-white">{f.product}</td>
                  <td className="py-3"><span className="badge bg-gray-700 text-gray-300 text-xs">{f.plastic}</span></td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full" style={{ width: `${f.demand}%` }} />
                      </div>
                      <span className="text-xs text-gray-400">{f.demand}</span>
                    </div>
                  </td>
                  <td className="py-3 text-green-400 font-medium">{f.price}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5">
                      <TrendIcon trend={f.trend} />
                      <span className={`text-xs font-medium ${f.trend === 'up' ? 'text-green-400' : f.trend === 'down' ? 'text-red-400' : 'text-yellow-400'}`}>{f.change}</span>
                    </div>
                  </td>
                  <td className="py-3 text-emerald-400 flex items-center gap-1"><Leaf size={12} /> {f.carbonSaving} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
