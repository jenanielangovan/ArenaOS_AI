"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Map, Users, Volume2, ShieldAlert, Sparkles, Store, Activity } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";

// Helper to generate animated heatmap grid
const generateHeatmapGrid = (type: string) => {
  return Array.from({ length: 15 }, (_, row) =>
    Array.from({ length: 20 }, (_, col) => {
      const rowCenter = 7;
      const colCenter = 10;
      const dist = Math.sqrt(Math.pow(row - rowCenter, 2) + Math.pow(col - colCenter, 2));
      let base = 90 - dist * 8;

      // Add spatial offsets/hotspots depending on heatmap type
      if (type === "noise") {
        // Hotspots near supporters stand (left side)
        const leftDist = Math.sqrt(Math.pow(row - 7, 2) + Math.pow(col - 3, 2));
        base = Math.max(base, 95 - leftDist * 10);
      } else if (type === "vendor") {
        // Hotspots near concessions (top and bottom corridors)
        if (row < 3 || row > 12) base = base + 30;
      } else if (type === "emergency") {
        // Focused hotspots near designated assembly / exit zones
        const exitDist = Math.sqrt(Math.pow(row - 0, 2) + Math.pow(col - 10, 2));
        base = Math.max(0, 100 - exitDist * 12);
      } else if (type === "activity") {
        // Hotspot near active play area (center pitch)
        const pitchDist = Math.sqrt(Math.pow(row - 7, 2) + Math.pow(col - 10, 2));
        base = Math.max(0, 100 - pitchDist * 6);
      }

      return Math.max(5, Math.min(100, Math.floor(base + Math.random() * 25)));
    })
  );
};

export default function HeatmapsPage() {
  const [activeTab, setActiveTab] = useState("crowd");
  const [grid, setGrid] = useState<number[][]>(() => generateHeatmapGrid("crowd"));
  const [prevTab, setPrevTab] = useState("crowd");

  // Derive state when activeTab changes (React recommended pattern for state resetting)
  if (activeTab !== prevTab) {
    setPrevTab(activeTab);
    setGrid(generateHeatmapGrid(activeTab));
  }

  useEffect(() => {
    // Animate grid cells periodically for realistic live feedback
    const interval = setInterval(() => {
      setGrid((prev) =>
        prev.map((row) =>
          row.map((val) => {
            const delta = Math.floor(Math.random() * 11) - 5; // -5 to +5 change
            return Math.max(5, Math.min(100, val + delta));
          })
        )
      );
    }, 1500);

    return () => clearInterval(interval);
  }, [activeTab]);

  const getHeatmapColor = (val: number, type: string) => {
    if (type === "crowd") {
      if (val > 80) return "bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.4)]";
      if (val > 60) return "bg-orange-500/60";
      if (val > 40) return "bg-yellow-500/50";
      if (val > 20) return "bg-green-500/40";
      return "bg-cyan-500/20";
    }
    if (type === "noise") {
      if (val > 80) return "bg-purple-600/80 shadow-[0_0_8px_rgba(168,85,247,0.4)]";
      if (val > 60) return "bg-fuchsia-500/60";
      if (val > 40) return "bg-pink-500/50";
      if (val > 20) return "bg-rose-500/30";
      return "bg-blue-500/10";
    }
    if (type === "activity") {
      if (val > 80) return "bg-blue-500/80 shadow-[0_0_8px_rgba(59,130,246,0.4)]";
      if (val > 60) return "bg-cyan-500/60";
      if (val > 40) return "bg-teal-500/50";
      if (val > 20) return "bg-emerald-500/30";
      return "bg-slate-500/10";
    }
    if (type === "emergency") {
      if (val > 80) return "bg-red-600/90 shadow-[0_0_10px_rgba(220,38,38,0.5)]";
      if (val > 60) return "bg-rose-500/60";
      if (val > 40) return "bg-orange-400/50";
      if (val > 20) return "bg-yellow-400/30";
      return "bg-stone-500/10";
    }
    // vendor
    if (val > 80) return "bg-amber-500/80 shadow-[0_0_8px_rgba(245,158,11,0.4)]";
    if (val > 60) return "bg-orange-400/60";
    if (val > 40) return "bg-yellow-400/50";
    if (val > 20) return "bg-lime-400/30";
    return "bg-emerald-500/10";
  };

  const getLegendLabels = (type: string) => {
    switch (type) {
      case "crowd":
        return ["Low Density", "Normal", "Busy", "Congested", "Critical"];
      case "noise":
        return ["Quiet (<40dB)", "Normal", "Loud (>80dB)", "Vibrant (>100dB)", "Extreme (>115dB)"];
      case "activity":
        return ["Idle", "Low Activity", "Active Play", "High Intensity", "Maximum Action"];
      case "emergency":
        return ["Clear Path", "Assembly Safe", "Route Active", "Critical Corridor", "Restricted Area"];
      default:
        return ["Low Traffic", "Standard sales", "High Demand", "Stock Alert", "Vendor Peak"];
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Stadium Heatmaps" description="Real-time localized spatial analytics across all stadium sectors" icon={Map} />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <TabsList>
            <TabsTrigger value="crowd" className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> Crowd</TabsTrigger>
            <TabsTrigger value="noise" className="flex items-center gap-1.5"><Volume2 className="w-3.5 h-3.5" /> Noise Level</TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5" /> Activity</TabsTrigger>
            <TabsTrigger value="emergency" className="flex items-center gap-1.5"><ShieldAlert className="w-3.5 h-3.5" /> Emergency</TabsTrigger>
            <TabsTrigger value="vendor" className="flex items-center gap-1.5"><Store className="w-3.5 h-3.5" /> Vendors</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-xs text-white/50 font-medium">LIVE TELEMETRY FEED</span>
          </div>
        </div>

        {/* Heatmap Visualisation Canvas */}
        <Card className="mt-6 border-white/[0.08] bg-white/[0.02]">
          <CardContent className="pt-6">
            <div className="flex justify-center overflow-x-auto pb-4">
              <div className="grid gap-[2px] bg-black/40 p-4 rounded-2xl border border-white/[0.04]" style={{ gridTemplateColumns: `repeat(20, minmax(0, 1fr))` }}>
                {grid.map((row, rIdx) =>
                  row.map((val, cIdx) => (
                    <motion.div
                      key={`${rIdx}-${cIdx}`}
                      className={`w-[22px] h-[22px] md:w-[30px] md:h-[30px] rounded-md ${getHeatmapColor(val, activeTab)} cursor-pointer transition-colors duration-500`}
                      whileHover={{ scale: 1.25, zIndex: 10 }}
                      title={`Value: ${val}% at Sector R${rIdx}C${cIdx}`}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Dynamic Legend */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mt-4 text-xs font-semibold text-white/50">
              {getLegendLabels(activeTab).map((label, idx) => {
                const dummyVal = 10 + idx * 22;
                return (
                  <div key={label} className="flex items-center gap-2">
                    <div className={`w-3.5 h-3.5 rounded-sm ${getHeatmapColor(dummyVal, activeTab)}`} />
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </Tabs>

      {/* AI Analytical Insights Panel */}
      <GlassCard>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3 className="font-semibold text-white">AI Spatial Analytics</h3>
        </div>
        <p className="text-sm text-white/70 leading-relaxed">
          {activeTab === "crowd" && "AI detected abnormal congestion build-up near Gate B entrance (Section 7, 8). Automated ticket queue rebalancing activated. Dynamic route guiding system on digital billboards updated to divert incoming flows to Gate A."}
          {activeTab === "noise" && "Decibel readings reached peak of 112dB in Section 3 (Ultra supporters stand) at 14:34 during Kim's opening goal. Average stadium ambient noise remains at comfortable 84dB. Noise safety alert limits normal."}
          {activeTab === "activity" && "Peak match activity mapped at center-right pitch area. Security patrols positioned near the player tunnel section have been alerted for halftime team crossover."}
          {activeTab === "emergency" && "All safe evacuation routes currently green. Emergency corridors have zero physical obstructions. Nearest response team response time calculated at 92 seconds."}
          {activeTab === "vendor" && "South Food Court concession queue times average 8.4 minutes. East corridor kiosks currently showing low usage - recommended push notifications to nearby seat holders to route demand efficiently."}
        </p>
      </GlassCard>
    </div>
  );
}
