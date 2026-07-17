// Comprehensive mock data for ArenaOS AI

export const stadiumStats = {
  totalCapacity: 68000,
  currentAttendance: 52847,
  occupancyRate: 77.7,
  totalGates: 12,
  activeGates: 10,
  vendors: 48,
  securityPersonnel: 186,
  medicalTeams: 8,
  volunteers: 124,
  parkingSpots: 8500,
  parkingOccupied: 6234,
  activeIncidents: 3,
  resolvedIncidents: 47,
  revenueToday: 2847500,
  averageRating: 4.7,
};

export const crowdFlowData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  gateA: Math.floor(
    i >= 12 && i <= 20 ? 2000 + Math.random() * 3000 : Math.random() * 500
  ),
  gateB: Math.floor(
    i >= 12 && i <= 20 ? 1800 + Math.random() * 2800 : Math.random() * 400
  ),
  gateC: Math.floor(
    i >= 12 && i <= 20 ? 1500 + Math.random() * 2500 : Math.random() * 300
  ),
  gateD: Math.floor(
    i >= 12 && i <= 20 ? 1200 + Math.random() * 2000 : Math.random() * 200
  ),
  predicted: Math.floor(
    i >= 12 && i <= 20 ? 1800 + Math.random() * 2600 : Math.random() * 350
  ),
}));

export const heatmapData = Array.from({ length: 20 }, (_, row) =>
  Array.from({ length: 20 }, (_, col) => {
    const centerDist = Math.sqrt(
      Math.pow(row - 10, 2) + Math.pow(col - 10, 2)
    );
    return Math.max(
      0,
      Math.min(100, Math.floor(90 - centerDist * 5 + Math.random() * 30))
    );
  })
);

export const incidents = [
  {
    id: "INC-001",
    type: "Medical Emergency",
    location: "Section B, Row 14",
    status: "In Progress",
    priority: "Critical",
    reportedAt: new Date(Date.now() - 300000),
    assignedTo: "Medical Team Alpha",
    description: "Fan experiencing chest pain, medical team dispatched",
  },
  {
    id: "INC-002",
    type: "Lost Child",
    location: "Gate C Area",
    status: "Active",
    priority: "High",
    reportedAt: new Date(Date.now() - 600000),
    assignedTo: "Security Team 3",
    description: "7-year-old male, blue shirt, separated from parents",
  },
  {
    id: "INC-003",
    type: "Spill",
    location: "Food Court North, Aisle 3",
    status: "Pending",
    priority: "Low",
    reportedAt: new Date(Date.now() - 120000),
    assignedTo: "Cleaning Crew B",
    description: "Large beverage spill creating slip hazard",
  },
  {
    id: "INC-004",
    type: "Broken Chair",
    location: "Section D, Row 22, Seat 15",
    status: "Resolved",
    priority: "Low",
    reportedAt: new Date(Date.now() - 3600000),
    assignedTo: "Maintenance Team 2",
    description: "Broken armrest, area cordoned off",
  },
  {
    id: "INC-005",
    type: "Security Issue",
    location: "VIP Entrance",
    status: "Resolved",
    priority: "Medium",
    reportedAt: new Date(Date.now() - 7200000),
    assignedTo: "Security Team 1",
    description: "Unauthorized access attempt, individual escorted out",
  },
];

export const vendors = [
  {
    id: "V001",
    name: "Stadium Bites",
    type: "Food",
    location: "North Food Court",
    sales: 12450,
    inventory: 67,
    peakHour: "15:00",
    rating: 4.5,
    popularItems: ["Hot Dogs", "Nachos", "Burgers"],
    status: "active",
  },
  {
    id: "V002",
    name: "Refreshment Hub",
    type: "Beverages",
    location: "East Wing",
    sales: 18920,
    inventory: 23,
    peakHour: "16:00",
    rating: 4.2,
    popularItems: ["Beer", "Soda", "Water"],
    status: "warning",
  },
  {
    id: "V003",
    name: "Pizza Paradise",
    type: "Food",
    location: "South Court",
    sales: 9870,
    inventory: 41,
    peakHour: "14:30",
    rating: 4.8,
    popularItems: ["Margherita", "Pepperoni", "BBQ Chicken"],
    status: "active",
  },
  {
    id: "V004",
    name: "Ice Cream Corner",
    type: "Desserts",
    location: "West Promenade",
    sales: 6540,
    inventory: 55,
    peakHour: "15:30",
    rating: 4.6,
    popularItems: ["Vanilla Cone", "Sundae", "Milkshake"],
    status: "active",
  },
  {
    id: "V005",
    name: "Merch Central",
    type: "Merchandise",
    location: "Main Concourse",
    sales: 34200,
    inventory: 78,
    peakHour: "13:00",
    rating: 4.3,
    popularItems: ["Team Jersey", "Scarf", "Cap"],
    status: "active",
  },
];

export const volunteers = [
  {
    id: "VOL-001",
    name: "Sarah Chen",
    role: "Crowd Management",
    location: "Gate A",
    status: "Active",
    tasksCompleted: 12,
    score: 95,
    since: "09:00",
  },
  {
    id: "VOL-002",
    name: "James Wilson",
    role: "Information Desk",
    location: "Main Lobby",
    status: "Active",
    tasksCompleted: 8,
    score: 88,
    since: "10:00",
  },
  {
    id: "VOL-003",
    name: "Maria Garcia",
    role: "First Aid Support",
    location: "Medical Station 2",
    status: "Active",
    tasksCompleted: 15,
    score: 97,
    since: "08:30",
  },
  {
    id: "VOL-004",
    name: "David Kim",
    role: "VIP Assistance",
    location: "VIP Lounge",
    status: "Idle",
    tasksCompleted: 6,
    score: 82,
    since: "11:00",
  },
  {
    id: "VOL-005",
    name: "Emma Thompson",
    role: "Parking Guide",
    location: "Parking Zone C",
    status: "Active",
    tasksCompleted: 20,
    score: 93,
    since: "07:00",
  },
  {
    id: "VOL-006",
    name: "Alex Rivera",
    role: "Crowd Management",
    location: "Gate B",
    status: "Active",
    tasksCompleted: 11,
    score: 90,
    since: "09:30",
  },
  {
    id: "VOL-007",
    name: "Lisa Park",
    role: "Food Court",
    location: "South Food Court",
    status: "Break",
    tasksCompleted: 9,
    score: 85,
    since: "10:30",
  },
  {
    id: "VOL-008",
    name: "Ryan Patel",
    role: "Security Support",
    location: "Section C",
    status: "Active",
    tasksCompleted: 14,
    score: 92,
    since: "08:00",
  },
];

export const sponsors = [
  {
    id: "SP001",
    name: "TechCorp Global",
    tier: "Platinum",
    budget: 500000,
    roi: 340,
    audience: "Tech Enthusiasts",
    matchScore: 96,
  },
  {
    id: "SP002",
    name: "SportsDrink Pro",
    tier: "Gold",
    budget: 250000,
    roi: 280,
    audience: "Athletes & Fans",
    matchScore: 92,
  },
  {
    id: "SP003",
    name: "AutoDrive Motors",
    tier: "Platinum",
    budget: 450000,
    roi: 310,
    audience: "Premium Consumers",
    matchScore: 88,
  },
  {
    id: "SP004",
    name: "FreshFoods Inc",
    tier: "Silver",
    budget: 150000,
    roi: 220,
    audience: "Family & Health",
    matchScore: 84,
  },
  {
    id: "SP005",
    name: "GameStream TV",
    tier: "Gold",
    budget: 350000,
    roi: 295,
    audience: "Digital Viewers",
    matchScore: 90,
  },
];

export const maintenanceItems = [
  {
    id: "MNT-001",
    item: "Light Fixture L-47",
    location: "Section C, Bay 3",
    type: "Electrical",
    severity: "Medium",
    predictedFailure: "2 days",
    score: 72,
    status: "Scheduled",
  },
  {
    id: "MNT-002",
    item: "Drainage Grate D-12",
    location: "Gate B Area",
    type: "Plumbing",
    severity: "Low",
    predictedFailure: "5 days",
    score: 85,
    status: "Monitoring",
  },
  {
    id: "MNT-003",
    item: "HVAC Unit H-08",
    location: "VIP Lounge",
    type: "Climate",
    severity: "High",
    predictedFailure: "12 hours",
    score: 45,
    status: "Urgent",
  },
  {
    id: "MNT-004",
    item: "Seat Row K-15 to K-20",
    location: "Section A",
    type: "Structural",
    severity: "Low",
    predictedFailure: "7 days",
    score: 88,
    status: "Scheduled",
  },
  {
    id: "MNT-005",
    item: "Water Pipe W-33",
    location: "Restroom Block D",
    type: "Plumbing",
    severity: "Medium",
    predictedFailure: "3 days",
    score: 68,
    status: "Monitoring",
  },
];

export const lostAndFoundItems = [
  {
    id: "LF-001",
    item: "Blue Backpack",
    location: "Section B, Row 8",
    reportedAt: new Date(Date.now() - 1800000),
    status: "Searching",
    description: "Navy blue JanSport backpack with laptop inside",
    matchConfidence: 0,
  },
  {
    id: "LF-002",
    item: "iPhone 16 Pro",
    location: "Food Court North",
    reportedAt: new Date(Date.now() - 3600000),
    status: "Found",
    description: "Space black iPhone 16 Pro with clear case",
    matchConfidence: 94,
  },
  {
    id: "LF-003",
    item: "Car Keys (Toyota)",
    location: "Gate A Entry",
    reportedAt: new Date(Date.now() - 7200000),
    status: "Claimed",
    description: "Toyota key fob with red lanyard",
    matchConfidence: 100,
  },
  {
    id: "LF-004",
    item: "Child's Teddy Bear",
    location: "Section E, Row 3",
    reportedAt: new Date(Date.now() - 900000),
    status: "Searching",
    description: "Brown teddy bear with red bow tie",
    matchConfidence: 0,
  },
];

export const weatherData = {
  current: {
    temp: 28,
    condition: "Partly Cloudy",
    humidity: 55,
    wind: 12,
    uv: 6,
    visibility: 10,
  },
  forecast: [
    { time: "14:00", temp: 29, condition: "Sunny", rain: 5 },
    { time: "15:00", temp: 30, condition: "Sunny", rain: 5 },
    { time: "16:00", temp: 29, condition: "Partly Cloudy", rain: 15 },
    { time: "17:00", temp: 27, condition: "Cloudy", rain: 35 },
    { time: "18:00", temp: 25, condition: "Light Rain", rain: 65 },
    { time: "19:00", temp: 24, condition: "Rain", rain: 80 },
    { time: "20:00", temp: 23, condition: "Cloudy", rain: 40 },
    { time: "21:00", temp: 22, condition: "Clear", rain: 10 },
  ],
  alerts: [
    {
      type: "Rain Warning",
      message:
        "Expected rainfall between 17:00-19:00. Recommend activating covered seating protocols.",
      severity: "warning",
    },
  ],
};

export const carbonData = {
  energyUsage: 4250,
  waterUsage: 12800,
  carbonEmissions: 2.8,
  wasteGenerated: 3400,
  recyclingRate: 68,
  sustainabilityScore: 82,
  hourlyEnergy: Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, "0")}:00`,
    usage: Math.floor(
      i >= 10 && i <= 22 ? 150 + Math.random() * 100 : 50 + Math.random() * 30
    ),
    solar: Math.floor(
      i >= 6 && i <= 18 ? 30 + Math.random() * 50 : 0
    ),
  })),
  recommendations: [
    "Switch to LED lighting in sections C-E to reduce energy by 15%",
    "Install motion-sensor taps in restrooms to cut water usage by 20%",
    "Deploy additional recycling stations in food court areas",
    "Optimize HVAC scheduling during low-occupancy periods",
  ],
};

export const parkingData = {
  totalSpots: 8500,
  occupied: 6234,
  reserved: 450,
  vip: 120,
  accessible: 85,
  zones: [
    { name: "Zone A", total: 2000, occupied: 1890, distance: "2 min walk" },
    { name: "Zone B", total: 2500, occupied: 1845, distance: "5 min walk" },
    { name: "Zone C", total: 2000, occupied: 1499, distance: "8 min walk" },
    { name: "Zone D", total: 1500, occupied: 800, distance: "12 min walk" },
    { name: "VIP", total: 500, occupied: 200, distance: "1 min walk" },
  ],
};

export const emotionData = {
  excitement: 78,
  happiness: 72,
  engagement: 85,
  frustration: 12,
  timeline: Array.from({ length: 12 }, (_, i) => ({
    time: `${(i * 10).toString().padStart(2, "0")}min`,
    excitement: 60 + Math.floor(Math.random() * 30),
    happiness: 55 + Math.floor(Math.random() * 35),
    engagement: 70 + Math.floor(Math.random() * 25),
    frustration: 5 + Math.floor(Math.random() * 20),
  })),
};

export const pricingData = {
  tickets: [
    { category: "General", basePrice: 75, currentPrice: 89, demand: 82, change: 18.7 },
    { category: "Premium", basePrice: 150, currentPrice: 178, demand: 71, change: 18.6 },
    { category: "VIP", basePrice: 350, currentPrice: 420, demand: 65, change: 20.0 },
    { category: "Family Pack", basePrice: 200, currentPrice: 215, demand: 88, change: 7.5 },
    { category: "Student", basePrice: 45, currentPrice: 45, demand: 90, change: 0 },
  ],
  factors: {
    demand: 0.82,
    weather: 0.95,
    dayOfWeek: 1.1,
    competitorPricing: 0.98,
    timeToEvent: 1.15,
  },
};

export const digitalTwinSections = [
  { id: "crowd", label: "Crowd Density", value: 77, status: "normal", icon: "Users" },
  { id: "security", label: "Security", value: 95, status: "normal", icon: "Shield" },
  { id: "food", label: "Food Services", value: 62, status: "warning", icon: "Utensils" },
  { id: "parking", label: "Parking", value: 73, status: "normal", icon: "Car" },
  { id: "power", label: "Power Grid", value: 67, status: "normal", icon: "Zap" },
  { id: "water", label: "Water Systems", value: 89, status: "normal", icon: "Droplets" },
  { id: "cleaning", label: "Cleaning", value: 54, status: "warning", icon: "Sparkles" },
  { id: "maintenance", label: "Maintenance", value: 81, status: "normal", icon: "Wrench" },
];

export const broadcastData = {
  liveCaptions: [
    "And it's a beautiful pass from Martinez to the left wing...",
    "The crowd erupts as the ball sails past the goalkeeper!",
    "What a save! The keeper dives to his right to deny the header!",
    "The referee signals for a corner kick...",
  ],
  matchSummary:
    "Thunder FC dominated possession in the first half with 62% ball control. Phoenix United's counter-attacking strategy produced 3 dangerous chances. The opening goal came from a brilliantly worked set piece in the 34th minute. Half-time score: Thunder FC 1 - 0 Phoenix United.",
  highlights: [
    { time: "12'", event: "Yellow Card - J.Martinez (Thunder FC)", type: "card" },
    { time: "27'", event: "Shot on Target - R.Silva (Phoenix United)", type: "chance" },
    { time: "34'", event: "⚽ GOAL - D.Kim (Thunder FC) - Header from corner", type: "goal" },
    { time: "41'", event: "Great Save - A.Patel (Phoenix United GK)", type: "save" },
    { time: "45'+2", event: "Half Time - Thunder FC 1-0 Phoenix United", type: "whistle" },
  ],
  socialCaptions: [
    "🔥 GOOOAL! D.Kim heads home from the corner! Thunder FC take the lead! #ArenaOS #ThunderFC",
    "💪 What a first half! Thunder FC controlling the tempo. Can Phoenix United find an equalizer? #ArenaOS",
    "📊 Half-time stats: Possession 62-38 | Shots 8-4 | Corners 5-2 in favor of Thunder FC #MatchDay",
  ],
};

export const vipExperience = {
  lounges: [
    { id: "L1", name: "Skybox Premium", capacity: 20, booked: 14, price: 2500, amenities: ["Private Bar", "Chef Service", "Screen Wall"] },
    { id: "L2", name: "Diamond Suite", capacity: 12, booked: 12, price: 5000, amenities: ["Butler", "Wine Collection", "Spa Access"] },
    { id: "L3", name: "Platinum Terrace", capacity: 30, booked: 22, price: 1500, amenities: ["Open Bar", "Buffet", "Premium Viewing"] },
    { id: "L4", name: "Royal Box", capacity: 8, booked: 6, price: 8000, amenities: ["Private Chef", "Concierge", "Helipad Access"] },
  ],
  meetAndGreet: [
    { player: "D. Kim", time: "Post-Match", slots: 5, booked: 3, price: 500 },
    { player: "J. Martinez", time: "Pre-Match", slots: 8, booked: 8, price: 350 },
    { player: "R. Silva", time: "Post-Match", slots: 6, booked: 4, price: 400 },
  ],
};

export const dashboardChartData = Array.from({ length: 7 }, (_, i) => ({
  day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
  attendance: Math.floor(35000 + Math.random() * 30000),
  revenue: Math.floor(1500000 + Math.random() * 2000000),
  incidents: Math.floor(2 + Math.random() * 8),
  satisfaction: Math.floor(80 + Math.random() * 18),
}));

export const realtimeMetrics = [
  { label: "Active Visitors", value: 52847, change: 2.4, trend: "up" as const },
  { label: "Revenue Today", value: 2847500, change: 12.8, trend: "up" as const },
  { label: "Active Incidents", value: 3, change: -40, trend: "down" as const },
  { label: "Fan Satisfaction", value: 94, change: 1.2, trend: "up" as const },
  { label: "Security Score", value: 98, change: 0.5, trend: "up" as const },
  { label: "System Health", value: 99.2, change: 0, trend: "stable" as const },
];

export const notifications = [
  { id: 1, title: "Gate B Congestion Alert", message: "Crowd density exceeding 85% threshold", type: "warning", time: "2m ago" },
  { id: 2, title: "Vendor Restock Needed", message: "Refreshment Hub beverages at 23% inventory", type: "alert", time: "5m ago" },
  { id: 3, title: "Medical Team Dispatched", message: "Team Alpha responding to Section B incident", type: "critical", time: "8m ago" },
  { id: 4, title: "Weather Update", message: "Rain expected at 17:00, activating protocols", type: "info", time: "12m ago" },
  { id: 5, title: "VIP Guest Arrival", message: "3 VIP guests arriving at Gate E in 10 minutes", type: "info", time: "15m ago" },
];
