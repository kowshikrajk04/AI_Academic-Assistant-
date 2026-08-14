import React, { useState } from 'react';
import { Trophy, Star, Leaf, Award, TrendingUp, Gift, Users } from 'lucide-react';

const USER = {
  name: 'Priya Sharma',
  greenPoints: 3420,
  recyclingCredits: 142,
  level: 'Eco Warrior',
  rank: 47,
  totalWaste: 28,
  carbonSaved: 58.4,
  nextLevel: 'Planet Guardian',
  nextPoints: 5000
};

const BADGES = [
  { id: '1', name: 'First Reporter', icon: '🥇', desc: 'Reported first plastic waste', points: 100, earned: true },
  { id: '2', name: 'Eco Warrior', icon: '🌿', desc: 'Recycled 10kg of plastic', points: 500, earned: true },
  { id: '3', name: 'Cleanup Champion', icon: '🏆', desc: 'Participated in 5 cleanups', points: 750, earned: false },
  { id: '4', name: 'River Guardian', icon: '🌊', desc: 'Reported 3 water body dumps', points: 300, earned: true },
  { id: '5', name: 'Carbon Saver', icon: '🌍', desc: 'Saved 50kg CO₂ equivalent', points: 1000, earned: true },
  { id: '6', name: 'Community Leader', icon: '👥', desc: 'Referred 10 active users', points: 600, earned: false },
  { id: '7', name: 'Waste Classifier', icon: '🔬', desc: 'Classified 50 plastic items', points: 400, earned: false },
  { id: '8', name: 'Market Trader', icon: '💹', desc: 'Completed 5 marketplace sales', points: 250, earned: false }
];

const LEADERBOARD = [
  { rank: 1, name: 'Arjun Mehta', points: 12480, city: 'Mumbai', badge: '🌍' },
  { rank: 2, name: 'Kavya Reddy', points: 10920, city: 'Hyderabad', badge: '🏆' },
  { rank: 3, name: 'Suresh Kumar', points: 9350, city: 'Chennai', badge: '🌿' },
  { rank: 4, name: 'Anjali Patel', points: 8120, city: 'Ahmedabad', badge: '🌊' },
  { rank: 5, name: 'Rohit Singh', points: 7890, city: 'Delhi', badge: '🥇' },
  { rank: 47, name: 'Priya Sharma (You)', points: 3420, city: 'Pune', badge: '🌿', isUser: true }
];

const REWARDS_CATALOG = [
  { name: 'Recycling Kit', cost: 500, icon: '♻️', desc: 'Complete home recycling set' },
  { name: '₹100 E-Voucher', cost: 1000, icon: '💳', desc: 'Valid at partner eco-stores' },
  { name: 'Tree Plantation', cost: 300, icon: '🌱', desc: 'Plant a tree in your name' },
  { name: 'Eco Tote Bag', cost: 200, icon: '🛍️', desc: 'Made from recycled PET' },
  { name: 'Solar Lamp', cost: 2000, icon: '💡', desc: 'Mini solar lamp for home' },
  { name: '₹500 Voucher', cost: 4000, icon: '🎁', desc: 'Premium eco-store credit' }
];

export default function Rewards() {
  const [activeTab, setActiveTab] = useState('profile');
  const [redeeming, setRedeeming] = useState({});
  const progress = (USER.greenPoints / USER.nextPoints) * 100;

  const redeem = (name, cost) => {
    if (USER.greenPoints < cost) return;
    setRedeeming(prev => ({ ...prev, [name]: true }));
    setTimeout(() => setRedeeming(prev => ({ ...prev, [name]: false })), 2000);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Rewards & Green Credits</h1>
        <p className="text-gray-400 mt-0.5">Earn points, unlock badges, and redeem eco-rewards</p>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-green-900/40 via-emerald-900/30 to-teal-900/40 border border-green-700/30 rounded-2xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-xl font-bold text-white">
                {USER.name[0]}
              </div>
              <div>
                <h2 className="font-bold text-white text-lg">{USER.name}</h2>
                <div className="flex items-center gap-2">
                  <span className="badge bg-green-500/20 text-green-400 border border-green-500/30">{USER.level}</span>
                  <span className="text-xs text-gray-400">Rank #{USER.rank}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black text-green-400">{USER.greenPoints.toLocaleString()}</div>
            <div className="text-xs text-gray-400">Green Points</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center bg-black/20 rounded-xl p-3">
            <div className="text-xl font-bold text-yellow-400">{USER.recyclingCredits}</div>
            <div className="text-xs text-gray-400">Recycling Credits</div>
          </div>
          <div className="text-center bg-black/20 rounded-xl p-3">
            <div className="text-xl font-bold text-blue-400">{USER.totalWaste} kg</div>
            <div className="text-xs text-gray-400">Waste Recycled</div>
          </div>
          <div className="text-center bg-black/20 rounded-xl p-3">
            <div className="text-xl font-bold text-emerald-400">{USER.carbonSaved} kg</div>
            <div className="text-xs text-gray-400">CO₂ Saved</div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Progress to {USER.nextLevel}</span>
            <span>{USER.greenPoints} / {USER.nextPoints} pts</span>
          </div>
          <div className="h-2.5 bg-black/30 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-900 border border-gray-800 rounded-xl p-1">
        {[['profile', 'Badges'], ['leaderboard', 'Leaderboard'], ['redeem', 'Redeem']].map(([id, label]) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === id ? 'bg-green-600 text-white' : 'text-gray-400 hover:text-white'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* Badges */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BADGES.map(b => (
            <div key={b.id} className={`card text-center ${b.earned ? 'border-green-700/30' : 'opacity-50'}`}>
              <div className="text-4xl mb-2 mx-auto">{b.icon}</div>
              <div className="text-sm font-semibold text-white">{b.name}</div>
              <div className="text-xs text-gray-400 mt-1">{b.desc}</div>
              <div className={`badge mt-2 ${b.earned ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-500'}`}>
                {b.earned ? '✓ Earned' : `+${b.points} pts`}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Leaderboard */}
      {activeTab === 'leaderboard' && (
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">🏆 Top Eco Champions</h3>
          <div className="space-y-2">
            {LEADERBOARD.map(u => (
              <div key={u.rank} className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${u.isUser ? 'bg-green-900/20 border border-green-700/30' : 'bg-gray-800 hover:bg-gray-750'}`}>
                <span className={`w-7 h-7 flex items-center justify-center rounded-lg text-sm font-black ${u.rank === 1 ? 'bg-yellow-500 text-yellow-900' : u.rank === 2 ? 'bg-gray-400 text-gray-900' : u.rank === 3 ? 'bg-amber-600 text-amber-900' : 'bg-gray-700 text-gray-300'}`}>
                  {u.rank}
                </span>
                <span className="text-xl">{u.badge}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{u.name}</div>
                  <div className="text-xs text-gray-500">{u.city}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-green-400">{u.points.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">points</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Redeem */}
      {activeTab === 'redeem' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {REWARDS_CATALOG.map(r => (
            <div key={r.name} className="card hover:border-gray-700 transition-all">
              <div className="text-4xl mb-3">{r.icon}</div>
              <h3 className="font-semibold text-white">{r.name}</h3>
              <p className="text-xs text-gray-400 mt-1 mb-4">{r.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-green-400 font-bold text-sm">{r.cost.toLocaleString()} pts</span>
                <button
                  onClick={() => redeem(r.name, r.cost)}
                  disabled={USER.greenPoints < r.cost}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                    redeeming[r.name] ? 'bg-green-700 text-white' :
                    USER.greenPoints >= r.cost ? 'bg-green-600 hover:bg-green-500 text-white' : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {redeeming[r.name] ? '✓ Redeemed!' : USER.greenPoints >= r.cost ? 'Redeem' : 'Need More Points'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
