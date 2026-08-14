import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Upload, Camera, Mic, CheckCircle, AlertCircle, ArrowRight, Loader } from 'lucide-react';

const TRANSLATIONS = {
  en: { title: 'AI Plastic Classifier', subtitle: 'Upload or capture plastic waste image for AI analysis', upload: 'Upload Image', camera: 'Use Camera', voice: 'Voice Command', analyzing: 'Analyzing with AI...', result: 'Classification Result', journey: 'Product Journey', products: 'Products from this Plastic', industries: 'Matching Industries' },
  hi: { title: 'AI प्लास्टिक पहचानकर्ता', subtitle: 'AI विश्लेषण के लिए प्लास्टिक कचरे की फ़ोटो अपलोड करें', upload: 'फ़ोटो अपलोड करें', camera: 'कैमरा खोलें', voice: 'आवाज़ से बताएं' },
  ta: { title: 'AI பிளாஸ்டிக் வகைப்படுத்தி', subtitle: 'AI பகுப்பாய்வுக்கு படம் பதிவேற்றவும்', upload: 'படம் பதிவேற்று', camera: 'கேமரா பயன்படுத்து', voice: 'குரல் கட்டளை' },
  mr: { title: 'AI प्लास्टिक ओळखणारा', subtitle: 'AI विश्लेषणासाठी प्लास्टिक कचऱ्याचा फोटो अपलोड करा', upload: 'फोटो अपलोड करा', camera: 'कॅमेरा वापरा', voice: 'आवाज कमांड' },
  te: { title: 'AI ప్లాస్టిక్ వర్గీకరణ', subtitle: 'AI విశ్లేషణ కోసం ప్లాస్టిక్ వ్యర్థ చిత్రాన్ని అప్‌లోడ్ చేయండి', upload: 'చిత్రం అప్‌లోడ్', camera: 'కెమెరా వాడండి', voice: 'వాయిస్ కమాండ్' }
};

const DEMO_IMAGES = ['🍶', '🧴', '🧃', '🛍️', '📦', '🥤'];

export default function ClassifyWaste({ lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [listening, setListening] = useState(false);
  const [activeJourneyStep, setActiveJourneyStep] = useState(null);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
    classify(file);
  };

  const classify = async (file) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const { data } = await axios.post('/api/classify', fd);
      setResult(data);
    } catch {
      // Demo mode — simulate result without a real file
      await new Promise(r => setTimeout(r, 2000));
      const types = ['PET', 'HDPE', 'PP', 'LDPE', 'PVC', 'PS'];
      const type = types[Math.floor(Math.random() * types.length)];
      simulateResult(type);
    }
    setLoading(false);
  };

  const simulateResult = (type) => {
    const demos = {
      PET: { plasticType: 'PET', confidence: 0.94, recyclability: 'Highly Recyclable', description: 'Polyethylene Terephthalate — water bottles, food containers, polyester fabric.', quantity: 2.5, weight: 0.06, estimatedValue: 1.08, pricePerKg: 18, carbonSaved: '0.13', color: '#3B82F6', products: [{ name: 'Polyester T-Shirts', icon: '👕', value: '₹120/kg output', demand: 'Very High' }, { name: 'School Bags', icon: '🎒', value: '₹95/kg output', demand: 'High' }, { name: 'Carpet Fiber', icon: '🏠', value: '₹75/kg output', demand: 'Medium' }, { name: 'New PET Bottles', icon: '🍶', value: '₹45/kg output', demand: 'High' }], productJourney: [{ step: 1, label: 'Collection', desc: 'PET bottles collected', icon: '🗑️' }, { step: 2, label: 'Sorting', desc: 'Automated sorting by color', icon: '🔄' }, { step: 3, label: 'Cleaning', desc: 'Industrial washing', icon: '🚿' }, { step: 4, label: 'Shredding', desc: 'Shredded into flakes', icon: '⚙️' }, { step: 5, label: 'Pelletizing', desc: 'Formed into rPET pellets', icon: '🔥' }, { step: 6, label: 'Manufacturing', desc: 'Spun into fiber', icon: '🏭' }, { step: 7, label: 'Final Product', desc: 'T-shirts & bags ready', icon: '✅' }], demandForecast: { trend: 'up', score: 92, label: 'Very High Demand' } },
      HDPE: { plasticType: 'HDPE', confidence: 0.89, recyclability: 'Highly Recyclable', description: 'High-Density Polyethylene — milk jugs, detergent bottles, pipes.', quantity: 3.0, weight: 0.12, estimatedValue: 2.64, pricePerKg: 22, carbonSaved: '0.22', color: '#10B981', products: [{ name: 'Plastic Pipes', icon: '🔧', value: '₹55/kg output', demand: 'High' }, { name: 'Garden Furniture', icon: '🌿', value: '₹65/kg output', demand: 'Medium' }], productJourney: [{ step: 1, label: 'Collection', desc: 'HDPE containers', icon: '🗑️' }, { step: 2, label: 'Sorting', desc: 'By resin type', icon: '🔄' }, { step: 3, label: 'Granulation', desc: 'Ground into granules', icon: '⚙️' }, { step: 4, label: 'Extrusion', desc: 'Extruded into shapes', icon: '🏭' }, { step: 5, label: 'Final Product', desc: 'Pipes and bins', icon: '✅' }], demandForecast: { trend: 'stable', score: 85, label: 'High Demand' } }
    };
    setResult(demos[type] || demos.PET);
  };

  const handleDemoScan = () => {
    setPreview(null);
    setLoading(true);
    setResult(null);
    const types = ['PET', 'HDPE', 'PP', 'LDPE'];
    const type = types[Math.floor(Math.random() * types.length)];
    setTimeout(() => { simulateResult(type); setLoading(false); }, 2000);
  };

  const startVoice = () => {
    if (!('webkitSpeechRecognition' in window)) { alert('Voice not supported in this browser.'); return; }
    const rec = new window.webkitSpeechRecognition();
    rec.lang = lang === 'hi' ? 'hi-IN' : lang === 'ta' ? 'ta-IN' : lang === 'mr' ? 'mr-IN' : lang === 'te' ? 'te-IN' : 'en-IN';
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e) => { handleDemoScan(); };
    rec.start();
  };

  const confidencePct = result ? Math.round(result.confidence * 100) : 0;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{t.title}</h1>
        <p className="text-gray-400 mt-0.5">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Panel */}
        <div className="space-y-4">
          <div
            onClick={() => fileRef.current.click()}
            className="border-2 border-dashed border-gray-700 hover:border-green-600 rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 bg-gray-900 hover:bg-green-900/10 group"
          >
            {preview ? (
              <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-xl object-contain" />
            ) : (
              <div className="space-y-3">
                <Upload size={40} className="mx-auto text-gray-600 group-hover:text-green-500 transition-colors" />
                <div>
                  <p className="text-sm font-medium text-gray-300">{t.upload}</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />

          <div className="grid grid-cols-3 gap-3">
            <button onClick={() => fileRef.current.click()} className="btn-secondary text-sm justify-center">
              <Upload size={15} /> {t.upload}
            </button>
            <button onClick={handleDemoScan} className="btn-primary text-sm justify-center">
              <Camera size={15} /> Demo Scan
            </button>
            <button onClick={startVoice} className={`btn-secondary text-sm justify-center ${listening ? 'border border-red-500 text-red-400' : ''}`}>
              <Mic size={15} /> {listening ? 'Listening...' : t.voice || 'Voice'}
            </button>
          </div>

          {/* Demo plastic icons */}
          <div className="card">
            <p className="text-xs text-gray-500 mb-3">Quick scan demo items:</p>
            <div className="flex gap-3 flex-wrap">
              {DEMO_IMAGES.map((emoji, i) => (
                <button key={i} onClick={handleDemoScan} className="text-2xl hover:scale-110 transition-transform p-2 bg-gray-800 rounded-xl">{emoji}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Panel */}
        <div className="space-y-4">
          {loading && (
            <div className="card flex flex-col items-center justify-center py-12 gap-4">
              <Loader size={32} className="text-green-400 animate-spin" />
              <div className="text-center">
                <p className="text-white font-medium">{t.analyzing || 'Analyzing with AI...'}</p>
                <p className="text-xs text-gray-400 mt-1">Running computer vision model</p>
              </div>
              <div className="w-48 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full animate-[progress_2s_ease-in-out]" style={{ width: '80%' }} />
              </div>
            </div>
          )}

          {result && !loading && (
            <>
              {/* Classification Card */}
              <div className="card border-l-4" style={{ borderLeftColor: result.color }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-black text-white">{result.plasticType}</span>
                      <span className={`badge ${result.recyclability.includes('Highly') ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'}`}>
                        {result.recyclability}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{result.description}</p>
                  </div>
                  <CheckCircle size={22} className="text-green-400 flex-shrink-0" />
                </div>

                {/* Confidence */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">AI Confidence</span>
                    <span className="font-bold text-white">{confidencePct}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${confidencePct}%`, backgroundColor: result.color }} />
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: 'Quantity', value: `${result.quantity} units` },
                    { label: 'Weight', value: `${result.weight} kg` },
                    { label: 'Market Value', value: `₹${result.estimatedValue}` },
                    { label: 'CO₂ Saved', value: `${result.carbonSaved} kg` }
                  ].map((m) => (
                    <div key={m.label} className="bg-gray-800 rounded-xl p-3 text-center">
                      <div className="text-sm font-bold text-white">{m.value}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Demand forecast */}
                {result.demandForecast && (
                  <div className="mt-3 flex items-center gap-2 p-2.5 bg-green-900/20 border border-green-700/30 rounded-xl">
                    <span className="text-lg">{result.demandForecast.trend === 'up' ? '📈' : result.demandForecast.trend === 'down' ? '📉' : '📊'}</span>
                    <div>
                      <span className="text-xs font-semibold text-green-400">{result.demandForecast.label}</span>
                      <div className="text-xs text-gray-500">Demand score: {result.demandForecast.score}/100</div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {!result && !loading && (
            <div className="card flex flex-col items-center justify-center py-12 text-center gap-3">
              <span className="text-5xl">🔍</span>
              <p className="text-gray-400 text-sm">Upload an image or click Demo Scan to see AI classification</p>
            </div>
          )}
        </div>
      </div>

      {/* Products & Journey */}
      {result && (
        <>
          <div className="card">
            <h2 className="text-sm font-semibold text-gray-300 mb-4">♻️ Products That Can Be Made From {result.plasticType}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {result.products?.map((p) => (
                <div key={p.name} className="bg-gray-800 hover:bg-gray-700 rounded-xl p-4 text-center transition-colors cursor-default">
                  <div className="text-3xl mb-2">{p.icon}</div>
                  <div className="text-sm font-semibold text-white">{p.name}</div>
                  <div className="text-xs text-green-400 mt-1">{p.value}</div>
                  <div className={`badge mt-2 text-xs ${p.demand === 'Very High' ? 'bg-green-500/20 text-green-400' : p.demand === 'High' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-700 text-gray-400'}`}>
                    {p.demand} Demand
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Journey */}
          {result.productJourney && (
            <div className="card">
              <h2 className="text-sm font-semibold text-gray-300 mb-4">🗺️ Product Transformation Journey</h2>
              <div className="flex items-start gap-2 overflow-x-auto pb-2">
                {result.productJourney.map((step, i) => (
                  <React.Fragment key={step.step}>
                    <button
                      onClick={() => setActiveJourneyStep(activeJourneyStep === step.step ? null : step.step)}
                      className={`flex-shrink-0 flex flex-col items-center gap-2 p-3 rounded-xl w-28 transition-all ${activeJourneyStep === step.step ? 'bg-green-900/30 border border-green-600/40' : 'bg-gray-800 hover:bg-gray-700'}`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${activeJourneyStep === step.step ? 'bg-green-600' : 'bg-gray-700'}`}>
                        {step.icon}
                      </div>
                      <div className="text-xs font-semibold text-white text-center">{step.label}</div>
                      {activeJourneyStep === step.step && (
                        <div className="text-xs text-gray-300 text-center mt-1">{step.desc}</div>
                      )}
                    </button>
                    {i < result.productJourney.length - 1 && (
                      <ArrowRight size={16} className="text-gray-600 mt-5 flex-shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">Click any step to see details</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
