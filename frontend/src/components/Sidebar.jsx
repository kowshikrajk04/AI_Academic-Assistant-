import React, { useState } from 'react';
import { Recycle, ScanLine, Factory, MapPin, ShoppingBag, Trophy, TrendingUp, Route, Globe, Menu, X, Leaf } from 'lucide-react';

const NAV = [
  { id: 'dashboard', label: { en: 'Dashboard', hi: 'डैशबोर्ड', ta: 'டாஷ்போர்டு', mr: 'डॅशबोर्ड', te: 'డాష్‌బోర్డ్' }, icon: Recycle },
  { id: 'classify', label: { en: 'Classify Waste', hi: 'कचरा पहचानें', ta: 'கழிவை வகைப்படுத்து', mr: 'कचरा ओळखा', te: 'వ్యర్థాన్ని వర్గీకరించు' }, icon: ScanLine },
  { id: 'industry', label: { en: 'Industry Match', hi: 'उद्योग मिलान', ta: 'தொழில் பொருத்தம்', mr: 'उद्योग जुळणी', te: 'పరిశ్రమ మ్యాచ్' }, icon: Factory },
  { id: 'dumping', label: { en: 'Dump Reports', hi: 'डंपिंग रिपोर्ट', ta: 'கழிவு அறிக்கை', mr: 'डंपिंग अहवाल', te: 'డంపింగ్ నివేదికలు' }, icon: MapPin },
  { id: 'marketplace', label: { en: 'Marketplace', hi: 'बाज़ार', ta: 'சந்தை', mr: 'बाजारपेठ', te: 'మార్కెట్‌ప్లేస్' }, icon: ShoppingBag },
  { id: 'rewards', label: { en: 'Rewards', hi: 'पुरस्कार', ta: 'வெகுமதிகள்', mr: 'बक्षीस', te: 'బహుమతులు' }, icon: Trophy },
  { id: 'forecast', label: { en: 'AI Forecast', hi: 'AI पूर्वानुमान', ta: 'AI முன்னறிவிப்பு', mr: 'AI अंदाज', te: 'AI అంచనా' }, icon: TrendingUp },
  { id: 'routes', label: { en: 'Route Optimizer', hi: 'रूट ऑप्टिमाइज़र', ta: 'வழி உகப்பாக்கி', mr: 'मार्ग ऑप्टिमायझर', te: 'రూట్ ఆప్టిమైజర్' }, icon: Route }
];

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'mr', name: 'मराठी' },
  { code: 'te', name: 'తెలుగు' }
];

export default function Sidebar({ activePage, setActivePage, lang, setLang }) {
  const [collapsed, setCollapsed] = useState(false);
  const [showLang, setShowLang] = useState(false);

  return (
    <aside className={`${collapsed ? 'w-16' : 'w-64'} flex flex-col bg-gray-900 border-r border-gray-800 transition-all duration-300 z-10`}>
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <Leaf size={18} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-white leading-none">Waste2Wealth</div>
              <div className="text-xs text-green-400">AI Platform</div>
            </div>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors ml-auto">
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActivePage(id)}
            title={collapsed ? label[lang] || label.en : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
              ${activePage === id
                ? 'bg-green-600/20 text-green-400 border border-green-600/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span className="truncate">{label[lang] || label.en}</span>}
          </button>
        ))}
      </nav>

      {/* Language selector */}
      <div className="p-3 border-t border-gray-800">
        <div className="relative">
          <button
            onClick={() => setShowLang(!showLang)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <Globe size={18} className="flex-shrink-0" />
            {!collapsed && <span>{LANGUAGES.find(l => l.code === lang)?.name}</span>}
          </button>
          {showLang && !collapsed && (
            <div className="absolute bottom-full left-0 right-0 mb-1 bg-gray-800 border border-gray-700 rounded-xl overflow-hidden shadow-xl z-50">
              {LANGUAGES.map(l => (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code); setShowLang(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${lang === l.code ? 'bg-green-600/20 text-green-400' : 'text-gray-300 hover:bg-gray-700'}`}
                >
                  {l.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
