"use client";
import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { DollarSign, TrendingUp, TrendingDown, Minus, Sliders, Sun, CloudRain, ShieldAlert } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";

const baseTickets = [
  { category: "VIP Suite", basePrice: 250, defaultDemand: 85 },
  { category: "Category 1 (Premium)", basePrice: 120, defaultDemand: 70 },
  { category: "Category 2 (Standard)", basePrice: 75, defaultDemand: 55 },
  { category: "Category 3 (Economy)", basePrice: 45, defaultDemand: 40 },
];

export default function PricingPage() {
  const [demand, setDemand] = useState(70); // 0 to 100
  const [competitorPrice, setCompetitorPrice] = useState(100); // % of normal
  const [weather, setWeather] = useState<"sunny" | "rain" | "cold">("sunny");
  const [hoursToStart, setHoursToStart] = useState(24); // 0 to 48 hours

  // Calculate factors dynamically
  const factors = useMemo(() => {
    const demandMult = 1.0 + (demand - 50) / 100;
    const competitorMult = competitorPrice / 100;
    const weatherMult = weather === "rain" ? 0.85 : weather === "cold" ? 0.95 : 1.1;
    const timeMult = hoursToStart < 6 ? 1.25 : hoursToStart < 24 ? 1.05 : 0.95;
    const overall = parseFloat((demandMult * competitorMult * weatherMult * timeMult).toFixed(2));

    return {
      demand: parseFloat(demandMult.toFixed(2)),
      competitor: parseFloat(competitorMult.toFixed(2)),
      weather: parseFloat(weatherMult.toFixed(2)),
      timeToEvent: parseFloat(timeMult.toFixed(2)),
      overall,
    };
  }, [demand, competitorPrice, weather, hoursToStart]);

  const tickets = useMemo(() => {
    return baseTickets.map((t) => {
      const currentPrice = Math.round(t.basePrice * factors.overall);
      const change = Math.round(((currentPrice - t.basePrice) / t.basePrice) * 100);
      const currentDemand = Math.min(100, Math.max(0, Math.round(t.defaultDemand * (demand / 70))));

      return {
        ...t,
        currentPrice,
        change,
        demand: currentDemand,
      };
    });
  }, [factors.overall, demand]);

  return (
    <div className="space-y-6">
      <PageHeader title="Dynamic Pricing Engine" description="AI-driven ticket pricing based on demand, weather, and competitor activity" icon={DollarSign} />

      {/* Factors Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 capitalize mb-1">Demand Factor</p>
          <p className={`text-2xl font-bold ${factors.demand > 1.0 ? "text-emerald-400" : factors.demand < 1.0 ? "text-red-400" : "text-white"}`}>
            {(factors.demand * 100).toFixed(0)}%
          </p>
          <p className="text-[10px] text-white/30">multiplier</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 capitalize mb-1">Competitor Activity</p>
          <p className={`text-2xl font-bold ${factors.competitor > 1.0 ? "text-emerald-400" : factors.competitor < 1.0 ? "text-red-400" : "text-white"}`}>
            {(factors.competitor * 100).toFixed(0)}%
          </p>
          <p className="text-[10px] text-white/30">multiplier</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 capitalize mb-1">Weather Impact</p>
          <p className={`text-2xl font-bold ${factors.weather > 1.0 ? "text-emerald-400" : factors.weather < 1.0 ? "text-red-400" : "text-white"}`}>
            {(factors.weather * 100).toFixed(0)}%
          </p>
          <p className="text-[10px] text-white/30">multiplier</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 capitalize mb-1">Time to Event</p>
          <p className={`text-2xl font-bold ${factors.timeToEvent > 1.0 ? "text-emerald-400" : factors.timeToEvent < 1.0 ? "text-red-400" : "text-white"}`}>
            {(factors.timeToEvent * 100).toFixed(0)}%
          </p>
          <p className="text-[10px] text-white/30">multiplier</p>
        </GlassCard>
        <GlassCard className="text-center col-span-2 md:col-span-1 border-cyan-500/30 bg-cyan-950/20">
          <p className="text-xs text-cyan-400 font-semibold mb-1">Overall AI Index</p>
          <p className="text-3xl font-extrabold text-cyan-300">
            {factors.overall.toFixed(2)}x
          </p>
          <p className="text-[10px] text-cyan-400/50">combined modifier</p>
        </GlassCard>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Controls Column */}
        <Card className="md:col-span-1 border-white/6 bg-white/2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Sliders className="w-5 h-5 text-cyan-400" /> Simulator Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Demand Slider */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/70">Fan Demand</span>
                <span className="text-cyan-400 font-bold">{demand}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={demand}
                onChange={(e) => setDemand(parseInt(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Competitor Price Slider */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/70">Competitor Index</span>
                <span className="text-cyan-400 font-bold">{competitorPrice}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="150"
                value={competitorPrice}
                onChange={(e) => setCompetitorPrice(parseInt(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Hours to Start Slider */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/70">Hours to Match</span>
                <span className="text-cyan-400 font-bold">{hoursToStart}h</span>
              </div>
              <input
                type="range"
                min="0"
                max="48"
                value={hoursToStart}
                onChange={(e) => setHoursToStart(parseInt(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Weather Selection */}
            <div>
              <span className="text-sm text-white/70 block mb-2">Weather Forecast</span>
              <div className="grid grid-cols-3 gap-2">
                {(["sunny", "rain", "cold"] as const).map((w) => (
                  <button
                    key={w}
                    onClick={() => setWeather(w)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 py-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-all duration-200",
                      weather === w
                        ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400"
                        : "border-white/8 bg-white/3 text-white/50 hover:bg-white/5"
                    )}
                  >
                    {w === "sunny" ? (
                      <Sun className="w-4 h-4" />
                    ) : w === "rain" ? (
                      <CloudRain className="w-4 h-4" />
                    ) : (
                      <ShieldAlert className="w-4 h-4" />
                    )}
                    <span className="capitalize">{w}</span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tickets Output Column */}
        <Card className="md:col-span-2 border-white/6 bg-white/2">
          <CardHeader>
            <CardTitle className="text-white">Active Optimized Tickets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {tickets.map((t, i) => (
              <motion.div
                key={t.category}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/2 border border-white/5"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{t.category}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-white/30 line-through">${t.basePrice}</span>
                    <span className="text-lg font-bold text-cyan-400">${t.currentPrice}</span>
                    {t.change > 0 ? (
                      <Badge variant="success" className="text-[10px]">
                        <TrendingUp className="w-3 h-3 mr-1" />+{t.change}%
                      </Badge>
                    ) : t.change < 0 ? (
                      <Badge variant="destructive" className="text-[10px]">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        {t.change}%
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-[10px]">
                        <Minus className="w-3 h-3 mr-1" />
                        No change
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="w-40 hidden sm:block">
                  <div className="flex justify-between text-xs text-white/40 mb-1">
                    <span>Demand</span>
                    <span>{t.demand}%</span>
                  </div>
                  <Progress value={t.demand} />
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
