// AI Helper functions that simulate AI responses with realistic delays and streaming

import { delay } from "./utils";

export interface AIResponse {
  text: string;
  confidence: number;
  processingTime: number;
  recommendations?: string[];
  data?: Record<string, unknown>;
}

const THINKING_PHRASES = [
  "Analyzing stadium telemetry data...",
  "Processing crowd flow patterns...",
  "Correlating sensor readings...",
  "Running predictive models...",
  "Optimizing resource allocation...",
  "Scanning security feeds...",
  "Computing optimal routes...",
  "Evaluating risk factors...",
  "Generating insights...",
  "Cross-referencing historical data...",
];

export function getRandomThinkingPhrase(): string {
  return THINKING_PHRASES[Math.floor(Math.random() * THINKING_PHRASES.length)];
}

export async function simulateAIResponse(
  prompt: string,
  responseMap: Record<string, AIResponse>,
  defaultResponse?: AIResponse
): Promise<AIResponse> {
  await delay(800 + Math.random() * 1200);

  const lowerPrompt = prompt.toLowerCase();
  for (const [key, response] of Object.entries(responseMap)) {
    if (lowerPrompt.includes(key.toLowerCase())) {
      return { ...response, processingTime: 800 + Math.random() * 1200 };
    }
  }

  return (
    defaultResponse || {
      text: `I've analyzed your request regarding "${prompt}". Based on current stadium data, all systems are operating within normal parameters. I recommend continuing to monitor key metrics and adjusting resource allocation as needed.`,
      confidence: 0.85 + Math.random() * 0.1,
      processingTime: 800 + Math.random() * 1200,
      recommendations: [
        "Continue monitoring current trends",
        "Review resource allocation in 30 minutes",
        "Prepare contingency plans for peak hours",
      ],
    }
  );
}

export function generateCrowdPrediction(hour: number): {
  density: number;
  gate: string;
  risk: string;
} {
  const baselineDensity =
    hour >= 14 && hour <= 20
      ? 0.7 + Math.random() * 0.25
      : 0.2 + Math.random() * 0.3;
  const gates = [
    "North Gate",
    "South Gate",
    "East Gate",
    "West Gate",
    "VIP Gate",
  ];
  const risks = ["Low", "Medium", "High", "Critical"];
  const riskIndex =
    baselineDensity > 0.85
      ? 3
      : baselineDensity > 0.65
      ? 2
      : baselineDensity > 0.4
      ? 1
      : 0;

  return {
    density: Math.round(baselineDensity * 100),
    gate: gates[Math.floor(Math.random() * gates.length)],
    risk: risks[riskIndex],
  };
}

export function generateSeatRecommendation(preferences: {
  budget: string;
  accessibility: boolean;
  family: boolean;
}): {
  section: string;
  row: string;
  seat: string;
  price: number;
  score: number;
  reasons: string[];
} {
  const sections = ["A", "B", "C", "D", "E", "VIP"];
  const section =
    preferences.budget === "premium"
      ? "VIP"
      : sections[Math.floor(Math.random() * 5)];
  const row = String.fromCharCode(65 + Math.floor(Math.random() * 20));
  const seat = String(Math.floor(Math.random() * 30) + 1);
  const price =
    section === "VIP"
      ? 250 + Math.random() * 200
      : 50 + Math.random() * 150;

  const reasons: string[] = [];
  if (preferences.accessibility) reasons.push("Accessible aisle seating");
  if (preferences.family) reasons.push("Family-friendly zone with amenities nearby");
  reasons.push("Optimal viewing angle for main action");
  reasons.push(`Low crowd density in Section ${section}`);

  return {
    section,
    row,
    seat,
    price: Math.round(price),
    score: 85 + Math.floor(Math.random() * 15),
    reasons,
  };
}

export function generateQueuePrediction(): {
  location: string;
  currentWait: number;
  predictedWait: number;
  recommendation: string;
}[] {
  return [
    {
      location: "Main Food Court",
      currentWait: 8 + Math.floor(Math.random() * 7),
      predictedWait: 12 + Math.floor(Math.random() * 8),
      recommendation: "Redirect to East Wing food court - 40% less traffic",
    },
    {
      location: "Gate A Entry",
      currentWait: 5 + Math.floor(Math.random() * 5),
      predictedWait: 15 + Math.floor(Math.random() * 10),
      recommendation: "Open auxiliary lanes to reduce congestion by 35%",
    },
    {
      location: "Restroom Block B",
      currentWait: 3 + Math.floor(Math.random() * 4),
      predictedWait: 8 + Math.floor(Math.random() * 5),
      recommendation: "Deploy mobile restroom units near Section C",
    },
    {
      location: "Merchandise Store",
      currentWait: 10 + Math.floor(Math.random() * 5),
      predictedWait: 6 + Math.floor(Math.random() * 4),
      recommendation: "Enable mobile ordering to reduce physical queue by 50%",
    },
    {
      location: "VIP Lounge Entry",
      currentWait: 2 + Math.floor(Math.random() * 3),
      predictedWait: 3 + Math.floor(Math.random() * 2),
      recommendation: "Normal operations - no action required",
    },
  ];
}

export function generateFixtures(): {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  time: string;
  venue: string;
  status: string;
}[] {
  const teams = [
    "Thunder FC",
    "Phoenix United",
    "Storm City",
    "Eagle Warriors",
    "Titan Athletic",
    "Nova Stars",
    "Apex Dynamo",
    "Blaze Rovers",
  ];

  const venues = [
    "Arena Stadium",
    "North Field",
    "Grand Arena",
    "Central Pitch",
  ];

  const fixtures = [];
  for (let i = 0; i < teams.length; i += 2) {
    fixtures.push({
      id: `FIX-${i}`,
      homeTeam: teams[i],
      awayTeam: teams[i + 1],
      date: `2026-07-${18 + Math.floor(i / 2)}`,
      time: `${14 + (i % 4)}:00`,
      venue: venues[Math.floor(i / 2)],
      status: i === 0 ? "Live" : i === 2 ? "Upcoming" : "Scheduled",
    });
  }
  return fixtures;
}

export function generateLeagueTable(): {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  points: number;
}[] {
  const teams = [
    "Thunder FC",
    "Phoenix United",
    "Storm City",
    "Eagle Warriors",
    "Titan Athletic",
    "Nova Stars",
    "Apex Dynamo",
    "Blaze Rovers",
  ];

  return teams
    .map((team, i) => {
      const won = 8 - i + Math.floor(Math.random() * 3);
      const drawn = Math.floor(Math.random() * 3);
      const lost = 10 - won - drawn;
      const gf = won * 2 + drawn + Math.floor(Math.random() * 5);
      const ga = lost * 2 + Math.floor(Math.random() * 3);
      return {
        position: i + 1,
        team,
        played: 10,
        won: Math.max(0, won),
        drawn: Math.max(0, drawn),
        lost: Math.max(0, lost),
        gf,
        ga,
        points: Math.max(0, won) * 3 + Math.max(0, drawn),
      };
    })
    .sort((a, b) => b.points - a.points)
    .map((t, i) => ({ ...t, position: i + 1 }));
}

export const commandCenterResponses: Record<string, AIResponse> = {
  congestion: {
    text: "Based on real-time crowd flow analysis, I predict a 73% increase in congestion at Gate B and the North Food Court within the next 15 minutes as halftime approaches. I recommend opening auxiliary Gate B2 and redirecting 30% of foot traffic through the East corridor.",
    confidence: 0.92,
    processingTime: 1200,
    recommendations: [
      "Open auxiliary Gate B2 immediately",
      "Deploy 4 additional security personnel to Gate B",
      "Activate digital signage redirecting to East corridor",
      "Alert food vendors in North Court to prepare for surge",
    ],
  },
  sponsor: {
    text: "I've generated 3 promotional banner concepts for TechCorp's halftime display. The banners feature dynamic LED animations optimized for the stadium's 4K display system. Estimated audience reach: 45,000 live + 2.1M broadcast viewers.",
    confidence: 0.88,
    processingTime: 1500,
    recommendations: [
      "Deploy Banner A to main scoreboard (highest visibility)",
      "Schedule Banner B for social media at 15-min intervals",
      "Reserve Banner C for VIP lounge displays",
    ],
  },
  food: {
    text: "Current inventory analysis shows critical shortages approaching: Beverages at 23% capacity (estimated depletion in 45 minutes), Hot Dogs at 34% (60 minutes), and Pizza at 41% (75 minutes). Three vendors in the East Wing have surplus inventory that can be redistributed.",
    confidence: 0.95,
    processingTime: 900,
    recommendations: [
      "Initiate emergency restocking for beverages",
      "Redistribute East Wing surplus to North Court",
      "Activate backup vendor agreements",
      "Enable mobile ordering to distribute demand",
    ],
  },
  volunteer: {
    text: "Volunteer deployment optimization complete. I've identified 12 idle volunteers who can be redeployed: 5 to crowd management at Gates A-C, 4 to assist with food distribution, and 3 to medical standby positions. This will improve response coverage by 34%.",
    confidence: 0.91,
    processingTime: 1100,
    recommendations: [
      "Reassign V-012, V-018, V-024 to Gate A",
      "Move V-007, V-033 to medical standby",
      "Deploy V-041 to VIP section for guest assistance",
      "Send push notifications to reassigned volunteers",
    ],
  },
  medical: {
    text: "Nearest medical team (Team Alpha) is located at Station 3, approximately 90 seconds from your location. Team Beta is at Station 7 as backup (3 minutes away). Both teams are currently available. I've also identified the nearest AED unit at Column P-14.",
    confidence: 0.97,
    processingTime: 600,
    recommendations: [
      "Dispatch Team Alpha to reported location",
      "Place Team Beta on standby alert",
      "Clear pathway through Section D for medical cart",
      "Notify stadium control room",
    ],
  },
  fixtures: {
    text: "Tomorrow's fixtures have been generated based on the tournament bracket and venue availability. 4 matches scheduled across 3 venues, with optimal rest periods between games. Referee assignments are balanced based on experience and recent workload.",
    confidence: 0.93,
    processingTime: 1300,
    recommendations: [
      "Match 1: Thunder FC vs Storm City at 14:00 (Arena Stadium)",
      "Match 2: Phoenix United vs Eagle Warriors at 16:00 (North Field)",
      "Match 3: Titan Athletic vs Nova Stars at 18:00 (Arena Stadium)",
      "Match 4: Apex Dynamo vs Blaze Rovers at 20:00 (Grand Arena)",
    ],
  },
  health: {
    text: "Stadium Health Summary: Overall score 94/100. All critical systems operational. Power grid at 67% capacity with 33% reserve. Water systems nominal. HVAC performing at 98% efficiency. 3 minor maintenance items flagged: Light fixture L-47 (Section C), drainage grate D-12 (Gate B area), and seat repair needed in Row K, Section A.",
    confidence: 0.96,
    processingTime: 800,
    recommendations: [
      "Schedule light fixture repair during next maintenance window",
      "Monitor drainage grate - not critical but needs attention",
      "Seat repair can be handled post-event",
      "All safety systems green - no immediate concerns",
    ],
  },
};
