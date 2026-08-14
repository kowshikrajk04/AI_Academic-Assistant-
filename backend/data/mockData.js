export const plasticData = {
  PET: {
    recyclability: 'Highly Recyclable',
    description: 'Polyethylene Terephthalate — commonly used in water bottles, food containers, and polyester fabric.',
    color: '#3B82F6',
    weightPerUnit: 0.025,
    pricePerKg: 18,
    carbonFactor: 2.1,
    demandForecast: { trend: 'up', score: 92, label: 'Very High Demand' },
    products: [
      { name: 'Polyester T-Shirts', icon: '👕', value: '₹120/kg output', demand: 'Very High' },
      { name: 'School Bags', icon: '🎒', value: '₹95/kg output', demand: 'High' },
      { name: 'Backpacks', icon: '🎽', value: '₹110/kg output', demand: 'High' },
      { name: 'Carpet Fiber', icon: '🏠', value: '₹75/kg output', demand: 'Medium' },
      { name: 'New PET Bottles', icon: '🍶', value: '₹45/kg output', demand: 'High' },
      { name: 'Polyester Fiber Fill', icon: '🧵', value: '₹85/kg output', demand: 'Very High' }
    ],
    productJourney: [
      { step: 1, label: 'Collection', desc: 'PET bottles collected from households & streets', icon: '🗑️' },
      { step: 2, label: 'Sorting', desc: 'Automated sorting by color and grade', icon: '🔄' },
      { step: 3, label: 'Cleaning', desc: 'Industrial washing & contaminant removal', icon: '🚿' },
      { step: 4, label: 'Shredding', desc: 'Mechanical shredding into flakes', icon: '⚙️' },
      { step: 5, label: 'Pelletizing', desc: 'Melting & forming into rPET pellets', icon: '🔥' },
      { step: 6, label: 'Manufacturing', desc: 'Spinning into polyester fiber or blow-molding', icon: '🏭' },
      { step: 7, label: 'Final Product', desc: 'T-shirts, bags, bottles ready for market', icon: '✅' }
    ]
  },
  HDPE: {
    recyclability: 'Highly Recyclable',
    description: 'High-Density Polyethylene — used in milk jugs, detergent bottles, and pipes.',
    color: '#10B981',
    weightPerUnit: 0.04,
    pricePerKg: 22,
    carbonFactor: 1.8,
    demandForecast: { trend: 'stable', score: 85, label: 'High Demand' },
    products: [
      { name: 'Plastic Pipes', icon: '🔧', value: '₹55/kg output', demand: 'High' },
      { name: 'Plastic Lumber', icon: '🪵', value: '₹48/kg output', demand: 'Medium' },
      { name: 'Garden Furniture', icon: '🌿', value: '₹65/kg output', demand: 'Medium' },
      { name: 'Recycling Bins', icon: '♻️', value: '₹42/kg output', demand: 'High' },
      { name: 'Detergent Bottles', icon: '🧴', value: '₹38/kg output', demand: 'High' }
    ],
    productJourney: [
      { step: 1, label: 'Collection', desc: 'HDPE containers from homes & industries', icon: '🗑️' },
      { step: 2, label: 'Sorting', desc: 'Separated by resin type and color', icon: '🔄' },
      { step: 3, label: 'Granulation', desc: 'Ground into small granules', icon: '⚙️' },
      { step: 4, label: 'Extrusion', desc: 'Extruded into pipes or molded parts', icon: '🏭' },
      { step: 5, label: 'Final Product', desc: 'Pipes, bins, lumber for construction', icon: '✅' }
    ]
  },
  PVC: {
    recyclability: 'Moderately Recyclable',
    description: 'Polyvinyl Chloride — used in pipes, cable insulation, and flooring.',
    color: '#F59E0B',
    weightPerUnit: 0.05,
    pricePerKg: 15,
    carbonFactor: 3.2,
    demandForecast: { trend: 'down', score: 55, label: 'Moderate Demand' },
    products: [
      { name: 'PVC Pipes', icon: '🔧', value: '₹35/kg output', demand: 'Medium' },
      { name: 'Flooring Tiles', icon: '🏠', value: '₹42/kg output', demand: 'Low' },
      { name: 'Cable Ducts', icon: '⚡', value: '₹38/kg output', demand: 'Medium' }
    ],
    productJourney: [
      { step: 1, label: 'Collection', desc: 'PVC from construction & demolition', icon: '🗑️' },
      { step: 2, label: 'Sorting', desc: 'Removal of metal and other contaminants', icon: '🔄' },
      { step: 3, label: 'Processing', desc: 'Mechanical or chemical recycling', icon: '⚙️' },
      { step: 4, label: 'Final Product', desc: 'Pipes, flooring, and cable management', icon: '✅' }
    ]
  },
  LDPE: {
    recyclability: 'Recyclable',
    description: 'Low-Density Polyethylene — used in plastic bags, squeeze bottles, and film.',
    color: '#8B5CF6',
    weightPerUnit: 0.008,
    pricePerKg: 14,
    carbonFactor: 1.6,
    demandForecast: { trend: 'up', score: 74, label: 'Good Demand' },
    products: [
      { name: 'Plastic Film', icon: '📦', value: '₹28/kg output', demand: 'High' },
      { name: 'Bin Liners', icon: '🗑️', value: '₹22/kg output', demand: 'High' },
      { name: 'Agricultural Film', icon: '🌾', value: '₹30/kg output', demand: 'Medium' },
      { name: 'Bubble Wrap', icon: '📬', value: '₹25/kg output', demand: 'Medium' }
    ],
    productJourney: [
      { step: 1, label: 'Collection', desc: 'Plastic bags & films from retail & homes', icon: '🗑️' },
      { step: 2, label: 'Cleaning', desc: 'Washing and drying of film materials', icon: '🚿' },
      { step: 3, label: 'Pelletizing', desc: 'Extrusion into LDPE pellets', icon: '⚙️' },
      { step: 4, label: 'Final Product', desc: 'New films, bags, and agricultural covers', icon: '✅' }
    ]
  },
  PP: {
    recyclability: 'Highly Recyclable',
    description: 'Polypropylene — used in food containers, auto parts, and textiles.',
    color: '#EC4899',
    weightPerUnit: 0.03,
    pricePerKg: 20,
    carbonFactor: 1.9,
    demandForecast: { trend: 'up', score: 88, label: 'Very High Demand' },
    products: [
      { name: 'Automotive Parts', icon: '🚗', value: '₹60/kg output', demand: 'Very High' },
      { name: 'Storage Containers', icon: '📦', value: '₹48/kg output', demand: 'High' },
      { name: 'Woven Sacks', icon: '🧺', value: '₹35/kg output', demand: 'High' },
      { name: 'Rope & Twine', icon: '🪢', value: '₹30/kg output', demand: 'Medium' },
      { name: 'Non-woven Fabric', icon: '🧵', value: '₹55/kg output', demand: 'Very High' }
    ],
    productJourney: [
      { step: 1, label: 'Collection', desc: 'PP containers and packaging materials', icon: '🗑️' },
      { step: 2, label: 'Sorting', desc: 'Optical sorting by polymer type', icon: '🔄' },
      { step: 3, label: 'Compounding', desc: 'Blending with additives for strength', icon: '⚗️' },
      { step: 4, label: 'Injection Molding', desc: 'Molded into automotive & industrial parts', icon: '🏭' },
      { step: 5, label: 'Final Product', desc: 'Auto parts, containers, fabric', icon: '✅' }
    ]
  },
  PS: {
    recyclability: 'Limited Recyclability',
    description: 'Polystyrene — used in disposable cups, foam packaging, and CD cases.',
    color: '#EF4444',
    weightPerUnit: 0.01,
    pricePerKg: 10,
    carbonFactor: 3.5,
    demandForecast: { trend: 'down', score: 42, label: 'Low Demand' },
    products: [
      { name: 'Insulation Boards', icon: '🏗️', value: '₹20/kg output', demand: 'Low' },
      { name: 'Photo Frames', icon: '🖼️', value: '₹18/kg output', demand: 'Low' },
      { name: 'Seedling Trays', icon: '🌱', value: '₹15/kg output', demand: 'Low' }
    ],
    productJourney: [
      { step: 1, label: 'Collection', desc: 'Foam and PS packaging from households', icon: '🗑️' },
      { step: 2, label: 'Densification', desc: 'Compressed to reduce volume', icon: '⚙️' },
      { step: 3, label: 'Processing', desc: 'Melted into PS ingots', icon: '🔥' },
      { step: 4, label: 'Final Product', desc: 'Insulation, frames, trays', icon: '✅' }
    ]
  }
};

export const industryPartners = [
  {
    id: '1', name: 'Reliance Polyester Ltd.', type: 'Textile Manufacturer',
    acceptedPlastics: ['PET'], minQuantity: '100 kg', priceOffered: '₹20/kg',
    location: 'Surat, Gujarat', rating: 4.8, verified: true,
    contact: '+91 98765 43210', description: 'Leading polyester fiber manufacturer accepting clean PET flakes and bottles.',
    certifications: ['ISO 9001', 'GRS Certified'], activeOrders: 15
  },
  {
    id: '2', name: 'EcoFiber Industries', type: 'Fiber Manufacturer',
    acceptedPlastics: ['PET', 'LDPE'], minQuantity: '50 kg', priceOffered: '₹18/kg',
    location: 'Ahmedabad, Gujarat', rating: 4.5, verified: true,
    contact: '+91 98765 43211', description: 'Converts PET waste into high-quality polyester fiber for apparel industry.',
    certifications: ['ISO 14001', 'OEKO-TEX'], activeOrders: 8
  },
  {
    id: '3', name: 'GreenPipe Solutions', type: 'Construction Materials',
    acceptedPlastics: ['HDPE', 'PVC', 'PP'], minQuantity: '200 kg', priceOffered: '₹25/kg',
    location: 'Pune, Maharashtra', rating: 4.6, verified: true,
    contact: '+91 98765 43212', description: 'Manufactures recycled plastic pipes for irrigation and construction.',
    certifications: ['BIS Certified', 'ISO 9001'], activeOrders: 22
  },
  {
    id: '4', name: 'BagMakers Co.', type: 'Bag Manufacturer',
    acceptedPlastics: ['PET', 'PP', 'LDPE'], minQuantity: '75 kg', priceOffered: '₹22/kg',
    location: 'Delhi NCR', rating: 4.3, verified: false,
    contact: '+91 98765 43213', description: 'Produces eco-friendly school bags and backpacks from recycled PET.',
    certifications: ['ISO 9001'], activeOrders: 5
  },
  {
    id: '5', name: 'CarpetWorld Recyclers', type: 'Carpet Manufacturer',
    acceptedPlastics: ['PET', 'PP'], minQuantity: '500 kg', priceOffered: '₹16/kg',
    location: 'Chennai, Tamil Nadu', rating: 4.7, verified: true,
    contact: '+91 98765 43214', description: 'Large-scale carpet fiber manufacturer using 100% recycled PET and PP.',
    certifications: ['GRS Certified', 'ISO 14001'], activeOrders: 30
  },
  {
    id: '6', name: 'AutoPlast Industries', type: 'Automotive Parts',
    acceptedPlastics: ['PP', 'HDPE'], minQuantity: '300 kg', priceOffered: '₹28/kg',
    location: 'Nashik, Maharashtra', rating: 4.9, verified: true,
    contact: '+91 98765 43215', description: 'Premium automotive component manufacturer using recycled PP and HDPE.',
    certifications: ['IATF 16949', 'ISO 9001'], activeOrders: 18
  },
  {
    id: '7', name: 'PackRight Solutions', type: 'Packaging Company',
    acceptedPlastics: ['PET', 'HDPE', 'LDPE', 'PP'], minQuantity: '100 kg', priceOffered: '₹19/kg',
    location: 'Bangalore, Karnataka', rating: 4.4, verified: true,
    contact: '+91 98765 43216', description: 'Sustainable packaging solutions using multi-type recycled plastics.',
    certifications: ['ISO 9001', 'FSC'], activeOrders: 12
  },
  {
    id: '8', name: 'FoamFix Recyclers', type: 'Insulation Manufacturer',
    acceptedPlastics: ['PS'], minQuantity: '25 kg', priceOffered: '₹12/kg',
    location: 'Hyderabad, Telangana', rating: 3.8, verified: false,
    contact: '+91 98765 43217', description: 'Specialized in densifying and recycling EPS/PS foam waste into insulation boards.',
    certifications: ['ISO 9001'], activeOrders: 3
  }
];

export const dumpingHotspots = [
  { id: '1', lat: 19.076, lng: 72.877, severity: 'critical', location: 'Mithi River Bank', riskScore: 95, status: 'active', reports: 24 },
  { id: '2', lat: 19.032, lng: 72.855, severity: 'high', location: 'Dharavi Nullah', riskScore: 72, status: 'active', reports: 18 },
  { id: '3', lat: 19.121, lng: 72.907, severity: 'medium', location: 'Thane Creek Shore', riskScore: 48, status: 'monitoring', reports: 11 },
  { id: '4', lat: 19.055, lng: 72.919, severity: 'low', location: 'Chembur Pond Area', riskScore: 22, status: 'resolved', reports: 6 },
  { id: '5', lat: 18.961, lng: 72.819, severity: 'high', location: 'Ulhas River Delta', riskScore: 68, status: 'active', reports: 15 },
  { id: '6', lat: 19.183, lng: 72.962, severity: 'critical', location: 'Vasai Creek', riskScore: 91, status: 'active', reports: 29 },
  { id: '7', lat: 19.217, lng: 72.978, severity: 'medium', location: 'Virar Lake Shore', riskScore: 44, status: 'monitoring', reports: 8 },
  { id: '8', lat: 18.928, lng: 72.831, severity: 'low', location: 'Navi Mumbai Wetland', riskScore: 19, status: 'resolved', reports: 4 }
];

export const rewardBadges = [
  { id: '1', name: 'First Reporter', icon: '🥇', description: 'Reported first plastic waste', points: 100 },
  { id: '2', name: 'Eco Warrior', icon: '🌿', description: 'Recycled 10kg of plastic', points: 500 },
  { id: '3', name: 'Cleanup Champion', icon: '🏆', description: 'Participated in 5 cleanups', points: 750 },
  { id: '4', name: 'River Guardian', icon: '🌊', description: 'Reported 3 water body dumps', points: 300 },
  { id: '5', name: 'Carbon Saver', icon: '🌍', description: 'Saved 50kg CO2 equivalent', points: 1000 },
  { id: '6', name: 'Community Leader', icon: '👥', description: 'Referred 10 active users', points: 600 },
  { id: '7', name: 'Waste Classifier', icon: '🔬', description: 'Classified 50 plastic items', points: 400 }
];
