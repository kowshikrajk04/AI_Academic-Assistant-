import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Phone, CheckCircle, Star, Package, Loader, Filter } from 'lucide-react';

const PLASTIC_TYPES = ['ALL', 'PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS'];

const TYPE_COLORS = {
  PET: 'bg-blue-500/20 text-blue-400',
  HDPE: 'bg-green-500/20 text-green-400',
  PVC: 'bg-yellow-500/20 text-yellow-400',
  LDPE: 'bg-purple-500/20 text-purple-400',
  PP: 'bg-pink-500/20 text-pink-400',
  PS: 'bg-red-500/20 text-red-400'
};

export default function IndustryMatch() {
  const [selected, setSelected] = useState('ALL');
  const [industries, setIndustries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [requestSent, setRequestSent] = useState({});

  const STATIC_PARTNERS = [
    { id: '1', name: 'Reliance Polyester Ltd.', type: 'Textile Manufacturer', acceptedPlastics: ['PET'], minQuantity: '100 kg', priceOffered: '₹20/kg', location: 'Surat, Gujarat', rating: 4.8, verified: true, contact: '+91 98765 43210', description: 'Leading polyester fiber manufacturer accepting clean PET flakes and bottles.', certifications: ['ISO 9001', 'GRS Certified'], activeOrders: 15 },
    { id: '2', name: 'EcoFiber Industries', type: 'Fiber Manufacturer', acceptedPlastics: ['PET', 'LDPE'], minQuantity: '50 kg', priceOffered: '₹18/kg', location: 'Ahmedabad, Gujarat', rating: 4.5, verified: true, contact: '+91 98765 43211', description: 'Converts PET waste into high-quality polyester fiber for apparel industry.', certifications: ['ISO 14001', 'OEKO-TEX'], activeOrders: 8 },
    { id: '3', name: 'GreenPipe Solutions', type: 'Construction Materials', acceptedPlastics: ['HDPE', 'PVC', 'PP'], minQuantity: '200 kg', priceOffered: '₹25/kg', location: 'Pune, Maharashtra', rating: 4.6, verified: true, contact: '+91 98765 43212', description: 'Manufactures recycled plastic pipes for irrigation and construction.', certifications: ['BIS Certified', 'ISO 9001'], activeOrders: 22 },
    { id: '4', name: 'BagMakers Co.', type: 'Bag Manufacturer', acceptedPlastics: ['PET', 'PP', 'LDPE'], minQuantity: '75 kg', priceOffered: '₹22/kg', location: 'Delhi NCR', rating: 4.3, verified: false, contact: '+91 98765 43213', description: 'Eco-friendly school bags from recycled PET.', certifications: ['ISO 9001'], activeOrders: 5 },
    { id: '5', name: 'CarpetWorld Recyclers', type: 'Carpet Manufacturer', acceptedPlastics: ['PET', 'PP'], minQuantity: '500 kg', priceOffered: '₹16/kg', location: 'Chennai, Tamil Nadu', rating: 4.7, verified: true, contact: '+91 98765 43214', description: 'Large-scale carpet fiber manufacturer using 100% recycled PET and PP.', certifications: ['GRS Certified', 'ISO 14001'], activeOrders: 30 },
    { id: '6', name: 'AutoPlast Industries', type: 'Automotive Parts', acceptedPlastics: ['PP', 'HDPE'], minQuantity: '300 kg', priceOffered: '₹28/kg', location: 'Nashik, Maharashtra', rating: 4.9, verified: true, contact: '+91 98765 43215', description: 'Premium automotive components using recycled PP and HDPE.', certifications: ['IATF 16949', 'ISO 9001'], activeOrders: 18 },
    { id: '7', name: 'PackRight Solutions', type: 'Packaging Company', acceptedPlastics: ['PET', 'HDPE', 'LDPE', 'PP'], minQuantity: '100 kg', priceOffered: '₹19/kg', location: 'Bangalore, Karnataka', rating: 4.4, verified: true, contact: '+91 98765 43216', description: 'Sustainable packaging using multi-type recycled plastics.', certifications: ['ISO 9001', 'FSC'], activeOrders: 12 },
    { id: '8', name: 'FoamFix Recyclers', type: 'Insulation Manufacturer', acceptedPlastics: ['PS'], minQuantity: '25 kg', priceOffered: '₹12/kg', location: 'Hyderabad, Telangana', rating: 3.8, verified: false, contact: '+91 98765 43217', description: 'Specialized in densifying and recycling EPS/PS foam waste.', certifications: ['ISO 9001'], activeOrders: 3 }
  ];

  useEffect(() => {
    setIndustries(STATIC_PARTNERS);
  }, []);

  const filtered = industries.filter(p => {
    const matchType = selected === 'ALL' || p.acceptedPlastics.includes(selected);
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.type.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const sendRequest = (id) => {
    setRequestSent(prev => ({ ...prev, [id]: true }));
    setTimeout(() => setRequestSent(prev => ({ ...prev, [id]: false })), 3000);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Industry Matching Engine</h1>
        <p className="text-gray-400 mt-0.5">AI-powered matching with companies that buy recycled plastic</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search by company, type, location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-green-600 focus:outline-none"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {PLASTIC_TYPES.map(t => (
            <button
              key={t}
              onClick={() => setSelected(t)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${selected === t ? 'bg-green-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-500">{filtered.length} companies found</p>

      {/* Industry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(p => (
          <div key={p.id} className="card hover:border-gray-700 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white text-sm">{p.name}</h3>
                  {p.verified && <CheckCircle size={14} className="text-green-400" />}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">{p.type} · {p.location}</div>
              </div>
              <div className="flex items-center gap-1 text-yellow-400 text-xs font-medium">
                <Star size={13} fill="currentColor" /> {p.rating}
              </div>
            </div>

            <p className="text-xs text-gray-400 mb-3">{p.description}</p>

            {/* Accepted plastics */}
            <div className="flex gap-1.5 flex-wrap mb-3">
              {p.acceptedPlastics.map(pt => (
                <span key={pt} className={`badge ${TYPE_COLORS[pt] || 'bg-gray-700 text-gray-300'}`}>{pt}</span>
              ))}
            </div>

            {/* Details */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="bg-gray-800 rounded-xl p-2.5 text-center">
                <div className="text-xs font-bold text-white">{p.priceOffered}</div>
                <div className="text-xs text-gray-500">Offered</div>
              </div>
              <div className="bg-gray-800 rounded-xl p-2.5 text-center">
                <div className="text-xs font-bold text-white">{p.minQuantity}</div>
                <div className="text-xs text-gray-500">Min Qty</div>
              </div>
              <div className="bg-gray-800 rounded-xl p-2.5 text-center">
                <div className="text-xs font-bold text-white">{p.activeOrders}</div>
                <div className="text-xs text-gray-500">Active Orders</div>
              </div>
            </div>

            {/* Certifications */}
            <div className="flex gap-1.5 flex-wrap mb-4">
              {p.certifications.map(c => (
                <span key={c} className="badge bg-blue-500/10 text-blue-400 border border-blue-500/20">{c}</span>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => sendRequest(p.id)}
                className={`flex-1 btn-primary text-xs justify-center py-2 ${requestSent[p.id] ? 'bg-green-700' : ''}`}
              >
                {requestSent[p.id] ? <><CheckCircle size={14} /> Request Sent!</> : <><Package size={14} /> Request Pickup</>}
              </button>
              <button className="btn-secondary text-xs py-2 px-3 flex items-center gap-1">
                <Phone size={13} /> Contact
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
