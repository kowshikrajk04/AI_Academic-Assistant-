import React, { useState } from 'react';
import { ShoppingCart, Star, CheckCircle, Package, Plus, MapPin, Truck } from 'lucide-react';

const TYPE_COLORS = {
  PET: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  HDPE: 'bg-green-500/20 text-green-400 border-green-500/30',
  PVC: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  LDPE: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  PP: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  PS: 'bg-red-500/20 text-red-400 border-red-500/30'
};

const INITIAL_LISTINGS = [
  { id: '1', type: 'PET', quantity: '500 kg', price: '₹18/kg', seller: 'Mumbai Scrap Co.', location: 'Mumbai', rating: 4.5, verified: true, available: true },
  { id: '2', type: 'HDPE', quantity: '200 kg', price: '₹22/kg', seller: 'Green Collect', location: 'Pune', rating: 4.2, verified: true, available: true },
  { id: '3', type: 'PP', quantity: '350 kg', price: '₹20/kg', seller: 'EcoSort Delhi', location: 'Delhi', rating: 4.7, verified: false, available: true },
  { id: '4', type: 'LDPE', quantity: '150 kg', price: '₹15/kg', seller: 'Chennai Waste', location: 'Chennai', rating: 3.9, verified: true, available: true },
  { id: '5', type: 'PET', quantity: '1000 kg', price: '₹16/kg', seller: 'Hyderabad Recycle', location: 'Hyderabad', rating: 4.8, verified: true, available: true },
  { id: '6', type: 'PS', quantity: '80 kg', price: '₹12/kg', seller: 'Kolkata Green', location: 'Kolkata', rating: 4.0, verified: false, available: true }
];

export default function Marketplace() {
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: 'PET', quantity: '', price: '', location: '' });
  const [pickedUp, setPickedUp] = useState({});
  const [showCart, setShowCart] = useState(false);

  const filtered = filter === 'ALL' ? listings : listings.filter(l => l.type === filter);

  const addListing = (e) => {
    e.preventDefault();
    setListings(prev => [{
      id: Date.now().toString(),
      ...form,
      price: `₹${form.price}/kg`,
      quantity: `${form.quantity} kg`,
      seller: 'You',
      rating: 5.0,
      verified: false,
      available: true
    }, ...prev]);
    setForm({ type: 'PET', quantity: '', price: '', location: '' });
    setShowForm(false);
  };

  const requestPickup = (id) => {
    setPickedUp(prev => ({ ...prev, [id]: true }));
    setTimeout(() => setPickedUp(prev => ({ ...prev, [id]: false })), 3000);
  };

  const addToCart = (item) => {
    setCart(prev => prev.find(c => c.id === item.id) ? prev : [...prev, item]);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Plastic Marketplace</h1>
          <p className="text-gray-400 mt-0.5">Buy, sell, and schedule pickup of recycled plastic materials</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowCart(!showCart)} className="btn-secondary text-sm relative">
            <ShoppingCart size={16} />
            Cart
            {cart.length > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full text-xs flex items-center justify-center text-white">{cart.length}</span>}
          </button>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">
            <Plus size={16} /> List Waste
          </button>
        </div>
      </div>

      {/* Sell Form */}
      {showForm && (
        <div className="card border-green-600/30">
          <h3 className="text-sm font-semibold text-white mb-4">Create New Listing</h3>
          <form onSubmit={addListing} className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-green-600 focus:outline-none">
              {['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS'].map(t => <option key={t}>{t}</option>)}
            </select>
            <input type="number" placeholder="Quantity (kg)" value={form.quantity} onChange={e => setForm(p => ({ ...p, quantity: e.target.value }))} required
              className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-green-600 focus:outline-none" />
            <input type="number" placeholder="Price per kg (₹)" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} required
              className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-green-600 focus:outline-none" />
            <input type="text" placeholder="Location / City" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} required
              className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-green-600 focus:outline-none" />
            <button type="submit" className="btn-primary text-sm col-span-2 justify-center">Publish Listing</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary text-sm col-span-2 justify-center">Cancel</button>
          </form>
        </div>
      )}

      {/* Cart */}
      {showCart && cart.length > 0 && (
        <div className="card border-blue-600/30">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <ShoppingCart size={15} className="text-blue-400" /> Cart ({cart.length} items)
          </h3>
          <div className="space-y-2">
            {cart.map(item => (
              <div key={item.id} className="flex items-center justify-between bg-gray-800 rounded-xl p-3">
                <div>
                  <span className={`badge ${TYPE_COLORS[item.type]} mr-2`}>{item.type}</span>
                  <span className="text-sm text-white">{item.quantity} from {item.seller}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-400 font-medium text-sm">{item.price}</span>
                  <button onClick={() => setCart(c => c.filter(i => i.id !== item.id))} className="text-red-400 hover:text-red-300 text-xs">Remove</button>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-primary w-full justify-center mt-3 text-sm">Proceed to Checkout</button>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {['ALL', 'PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS'].map(t => (
          <button key={t} onClick={() => setFilter(t)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${filter === t ? 'bg-green-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Listings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(l => (
          <div key={l.id} className="card hover:border-gray-700 transition-all">
            <div className="flex items-start justify-between mb-3">
              <span className={`badge border ${TYPE_COLORS[l.type] || 'bg-gray-700 text-gray-300'} text-sm font-bold`}>{l.type}</span>
              <div className="flex items-center gap-1 text-yellow-400 text-xs">
                <Star size={12} fill="currentColor" /> {l.rating}
              </div>
            </div>
            <div className="mb-3">
              <div className="text-xl font-bold text-white">{l.quantity}</div>
              <div className="text-green-400 font-semibold text-sm">{l.price}</div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
              <Package size={12} /> {l.seller} {l.verified && <CheckCircle size={11} className="text-green-400" />}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
              <MapPin size={12} /> {l.location}
            </div>
            <div className="flex gap-2">
              <button onClick={() => addToCart(l)} className={`flex-1 btn-primary text-xs py-2 justify-center ${cart.find(c => c.id === l.id) ? 'bg-blue-700' : ''}`}>
                {cart.find(c => c.id === l.id) ? '✓ In Cart' : '🛒 Buy'}
              </button>
              <button onClick={() => requestPickup(l.id)} className={`btn-secondary text-xs py-2 flex items-center gap-1 ${pickedUp[l.id] ? 'border-green-500 text-green-400' : ''}`}>
                <Truck size={13} /> {pickedUp[l.id] ? 'Scheduled!' : 'Pickup'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
