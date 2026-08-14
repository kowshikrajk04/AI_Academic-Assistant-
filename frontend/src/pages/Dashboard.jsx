import React from 'react';
import { Recycle, AlertTriangle, TrendingUp, Users, Leaf, DollarSign, MapPin, Award } from 'lucide-react';

const STATS = [
  { label: 'Tonnes Recycled', value: '2,847', change: '+12.5%', icon: Recycle, color: 'text-green-400', bg: 'bg-green-500/10' },
  { label: 'Active Reports', value: '1,203', change: '+8.2%', icon: AlertTriangle, color: 'text-orange-400', bg: 'bg-orange-500/10' },
  { label: 'Revenue Generated', value: '₹94.2L', change: '+22.1%', icon: DollarSign, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  { label: 'CO₂ Saved (tonnes)', value: '5,621', change: '+18.3%', icon: Leaf, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { label: 'Active Users', value: '48,392', change: '+31.7%', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Dump Hotspots', value: '127', change: '-9.4%', icon: MapPin, color: 'text-red-400', bg: 'bg-red-500/10' },
  { label: 'Industry Partners', value: '342', change: '+15.0%', icon: TrendingUp, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { label: 'Points Distributed', value: '8.4M', change: '+44.2%', icon: Award, color: 'text-pink-400', bg: 'bg-pink-500/10' }
];

const PLASTIC_BREAKDOWN = [
  { type: 'PET', pct: 38, color: '#3B82F6', tonnes: '1,081' },
  { type: 'HDPE', pct: 22, color: '#10B981', tonnes: '626' },
  { type: 'PP', pct: 18, color: '#EC4899', tonnes: '512' },
  { type: 'LDPE', pct: 12, color: '#8B5CF6', tonnes: '341' },
  { type: 'PVC', pct: 6, color: '#F59E0B', tonnes: '171' },
  { type: 'PS', pct: 4, color: '#EF4444', tonnes: '114' }
];

const RECENT_ACTIVITY = [
  { user: 'Priya S.', action: 'Classified 5kg PET waste', points: '+250 pts', time: '2 min ago', icon: '♻️' },
  { user: 'Rahul M.', action: 'Reported illegal dump near Mithi River', points: '+100 pts', time: '8 min ago', icon: '📍' },
  { user: 'Chennai Recycle Co.', action: 'Listed 200kg HDPE for sale', points: '', time: '15 min ago', icon: '🏭' },
  { user: 'AutoPlast Ind.', action: 'Requested 500kg PP pickup', points: '', time: '22 min ago', icon: '🚛' },
  { user: 'Kavya T.', action: 'Earned Eco Warrior badge', points: '+500 pts', time: '35 min ago', icon: '🏆' },
  { user: 'GreenRoute', action: 'Optimized 12 collection routes', points: '', time: '1 hr ago', icon: '🗺️' }
];

export default function Dashboard({ setActivePage }) {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Waste2Wealth AI</h1>
          <p className="text-gray-400 mt-0.5">Circular Economy Platform — Real-time Overview</p>
        </div>
        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 text-sm font-medium">Live</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="card hover:border-gray-700 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-9 h-9 ${s.bg} rounded-lg flex items-center justify-center`}>
                <s.icon size={18} className={s.color} />
              </div>
              <span className={`text-xs font-medium ${s.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {s.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plastic Type Breakdown */}
        <div className="card lg:col-span-1">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">Plastic Type Breakdown</h2>
          <div className="space-y-3">
            {PLASTIC_BREAKDOWN.map((p) => (
              <div key={p.type}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-white">{p.type}</span>
                  <span className="text-gray-400">{p.tonnes}t — {p.pct}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${p.pct}%`, backgroundColor: p.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card lg:col-span-2">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {RECENT_ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-colors">
                <span className="text-xl">{a.icon}</span>
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium text-white">{a.user}</span>
                  <p className="text-xs text-gray-400 truncate">{a.action}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  {a.points && <div className="text-xs text-green-400 font-medium">{a.points}</div>}
                  <div className="text-xs text-gray-500">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-semibold text-gray-300 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Classify Plastic', icon: '🔍', page: 'classify', desc: 'AI waste detection' },
            { label: 'Report Dumping', icon: '📍', page: 'dumping', desc: 'Flag illegal waste' },
            { label: 'Find Buyers', icon: '🏭', page: 'industry', desc: 'Connect with industries' },
            { label: 'Sell Waste', icon: '💰', page: 'marketplace', desc: 'Marketplace listing' }
          ].map((a) => (
            <button
              key={a.page}
              onClick={() => setActivePage(a.page)}
              className="card hover:border-green-600/40 hover:bg-green-900/10 transition-all text-left group"
            >
              <div className="text-2xl mb-2">{a.icon}</div>
              <div className="text-sm font-semibold text-white group-hover:text-green-400 transition-colors">{a.label}</div>
              <div className="text-xs text-gray-500 mt-0.5">{a.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Environmental Impact Banner */}
      <div className="bg-gradient-to-r from-green-900/40 via-emerald-900/30 to-teal-900/40 border border-green-700/30 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">🌍</span>
          <div>
            <h3 className="font-semibold text-white">Environmental Impact This Month</h3>
            <p className="text-xs text-green-300/70">Waste2Wealth community contribution</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">5,621t</div>
            <div className="text-xs text-gray-400">CO₂ Emissions Saved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">2.8M L</div>
            <div className="text-xs text-gray-400">Water Conserved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">₹94.2L</div>
            <div className="text-xs text-gray-400">Economic Value Created</div>
          </div>
        </div>
      </div>
    </div>
  );
}
