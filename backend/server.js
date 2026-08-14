import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { plasticData, industryPartners, dumpingHotspots, rewardBadges } from './data/mockData.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// ─── Plastic Classification ────────────────────────────────────────────────
app.post('/api/classify', upload.single('image'), (req, res) => {
  const types = ['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS'];
  const detected = types[Math.floor(Math.random() * types.length)];
  const data = plasticData[detected];
  const confidence = (0.75 + Math.random() * 0.23).toFixed(2);
  const quantity = (0.5 + Math.random() * 4.5).toFixed(1);
  const weight = (parseFloat(quantity) * data.weightPerUnit).toFixed(2);
  const value = (parseFloat(weight) * data.pricePerKg).toFixed(2);

  res.json({
    id: uuidv4(),
    plasticType: detected,
    confidence: parseFloat(confidence),
    recyclability: data.recyclability,
    description: data.description,
    color: data.color,
    quantity: parseFloat(quantity),
    weight: parseFloat(weight),
    estimatedValue: parseFloat(value),
    pricePerKg: data.pricePerKg,
    carbonSaved: (parseFloat(weight) * data.carbonFactor).toFixed(2),
    products: data.products,
    productJourney: data.productJourney,
    demandForecast: data.demandForecast,
    timestamp: new Date().toISOString()
  });
});

// ─── Industry Matching ────────────────────────────────────────────────────
app.get('/api/industries/:plasticType', (req, res) => {
  const { plasticType } = req.params;
  const matched = industryPartners.filter(p =>
    p.acceptedPlastics.includes(plasticType.toUpperCase())
  );
  res.json(matched);
});

// ─── Dumping Report ───────────────────────────────────────────────────────
app.post('/api/dumping/report', upload.single('image'), (req, res) => {
  const { lat, lng, description, location } = req.body;
  const severities = ['low', 'medium', 'high', 'critical'];
  const severity = severities[Math.floor(Math.random() * severities.length)];
  const riskScores = { low: 20, medium: 45, high: 70, critical: 95 };

  const report = {
    id: uuidv4(),
    lat: parseFloat(lat) || 19.076 + (Math.random() - 0.5) * 0.1,
    lng: parseFloat(lng) || 72.877 + (Math.random() - 0.5) * 0.1,
    severity,
    description: description || 'Plastic waste accumulation detected',
    location: location || 'Reported Location',
    riskScore: riskScores[severity],
    waterBodyProximity: (Math.random() * 500).toFixed(0) + 'm',
    populationImpact: Math.floor(Math.random() * 5000) + 500,
    estimatedVolume: (Math.random() * 50 + 5).toFixed(1) + ' cubic meters',
    cleanupPriority: severity === 'critical' ? 1 : severity === 'high' ? 2 : severity === 'medium' ? 3 : 4,
    predictedSpread: severity === 'critical' ? 'High risk of spreading within 48hrs' : 'Contained within current area',
    timestamp: new Date().toISOString(),
    status: 'pending'
  };

  res.json({ success: true, report });
});

// ─── Hotspots Map Data ────────────────────────────────────────────────────
app.get('/api/dumping/hotspots', (req, res) => {
  res.json(dumpingHotspots);
});

// ─── Demand Forecast ──────────────────────────────────────────────────────
app.get('/api/forecast', (req, res) => {
  const forecasts = [
    { product: 'Polyester Fiber', demand: 92, trend: 'up', price: '₹85/kg', change: '+12%' },
    { product: 'Recycled PET Bottles', demand: 78, trend: 'up', price: '₹42/kg', change: '+8%' },
    { product: 'HDPE Pipes', demand: 85, trend: 'stable', price: '₹55/kg', change: '+2%' },
    { product: 'PP Granules', demand: 71, trend: 'up', price: '₹48/kg', change: '+15%' },
    { product: 'Recycled Bags', demand: 88, trend: 'up', price: '₹62/kg', change: '+20%' },
    { product: 'Carpet Fiber', demand: 65, trend: 'stable', price: '₹38/kg', change: '+3%' },
    { product: 'PVC Pipes', demand: 58, trend: 'down', price: '₹35/kg', change: '-5%' },
    { product: 'LDPE Film', demand: 74, trend: 'up', price: '₹40/kg', change: '+9%' }
  ];
  res.json(forecasts);
});

// ─── Rewards ──────────────────────────────────────────────────────────────
app.get('/api/rewards/:userId', (req, res) => {
  res.json({
    userId: req.params.userId,
    greenPoints: Math.floor(Math.random() * 5000) + 500,
    recyclingCredits: Math.floor(Math.random() * 200) + 50,
    level: 'Eco Warrior',
    badges: rewardBadges.slice(0, Math.floor(Math.random() * 5) + 2),
    totalWasteReported: Math.floor(Math.random() * 50) + 5,
    carbonSaved: (Math.random() * 100 + 10).toFixed(1),
    rank: Math.floor(Math.random() * 1000) + 1
  });
});

// ─── Marketplace ─────────────────────────────────────────────────────────
app.get('/api/marketplace', (req, res) => {
  const listings = [
    { id: uuidv4(), type: 'PET', quantity: '500 kg', price: '₹18/kg', seller: 'Mumbai Scrap Co.', location: 'Mumbai', rating: 4.5, verified: true },
    { id: uuidv4(), type: 'HDPE', quantity: '200 kg', price: '₹22/kg', seller: 'Green Collect', location: 'Pune', rating: 4.2, verified: true },
    { id: uuidv4(), type: 'PP', quantity: '350 kg', price: '₹20/kg', seller: 'EcoSort Delhi', location: 'Delhi', rating: 4.7, verified: false },
    { id: uuidv4(), type: 'LDPE', quantity: '150 kg', price: '₹15/kg', seller: 'Chennai Waste', location: 'Chennai', rating: 3.9, verified: true },
    { id: uuidv4(), type: 'PET', quantity: '1000 kg', price: '₹16/kg', seller: 'Hyderabad Recycle', location: 'Hyderabad', rating: 4.8, verified: true },
    { id: uuidv4(), type: 'PS', quantity: '80 kg', price: '₹12/kg', seller: 'Kolkata Green', location: 'Kolkata', rating: 4.0, verified: false }
  ];
  res.json(listings);
});

// ─── Route Optimization ───────────────────────────────────────────────────
app.post('/api/routes/optimize', (req, res) => {
  const { collectionPoints } = req.body;
  const optimized = {
    originalDistance: (Math.random() * 50 + 30).toFixed(1),
    optimizedDistance: (Math.random() * 25 + 15).toFixed(1),
    fuelSaved: (Math.random() * 8 + 2).toFixed(1),
    timeSaved: Math.floor(Math.random() * 45 + 15),
    co2Reduced: (Math.random() * 5 + 1).toFixed(2),
    waypoints: collectionPoints || [],
    estimatedTime: Math.floor(Math.random() * 120 + 60) + ' minutes'
  };
  res.json(optimized);
});

app.listen(PORT, () => console.log(`Waste2Wealth API running on port ${PORT}`));
