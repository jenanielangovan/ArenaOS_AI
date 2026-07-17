"use client";
import React from "react";
import { motion } from "framer-motion";
import { Leaf, Zap, Droplets, Trash2, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ResponsiveContainer, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, Area } from "recharts";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { carbonData } from "@/lib/mock-data";

export default function CarbonDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Carbon Dashboard" description="Track energy efficiency, water usage, waste recycling and sustainability metrics" icon={Leaf} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="hover:border-emerald-500/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{carbonData.energyUsage} kWh</p>
              <p className="text-xs text-white/40">Energy Consumption</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="hover:border-emerald-500/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{carbonData.waterUsage} L</p>
              <p className="text-xs text-white/40">Water Usage</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="hover:border-emerald-500/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{carbonData.carbonEmissions} t</p>
              <p className="text-xs text-white/40">CO2 Emissions</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="hover:border-emerald-500/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{carbonData.sustainabilityScore}/100</p>
              <p className="text-xs text-white/40">Sustainability Score</p>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              Hourly Power Usage & Solar Generation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={carbonData.hourlyEnergy}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="hour" stroke="rgba(255,255,255,0.3)" fontSize={12} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(10,10,26,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "white",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="usage"
                    stroke="#06b6d4"
                    fillOpacity={1}
                    fill="url(#colorUsage)"
                    strokeWidth={2}
                    name="Grid Usage (kW)"
                  />
                  <Area
                    type="monotone"
                    dataKey="solar"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#colorSolar)"
                    strokeWidth={2}
                    name="Solar Generation (kW)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-purple-400" />
              Waste & Recycling
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white/40">Waste Generated</span>
                <span className="text-white font-medium">{carbonData.wasteGenerated} kg</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: "70%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white/40">Recycling Rate</span>
                <span className="text-emerald-400 font-medium">{carbonData.recyclingRate}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${carbonData.recyclingRate}%` }} />
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] space-y-2">
              <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider">Carbon Reduction Impact</h4>
              <p className="text-sm text-emerald-400/90 font-medium">Saved 1.4 tons of CO2 today through solar & recycling</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" /> Green AI Recommendations
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {carbonData.recommendations.map((rec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-colors cursor-pointer group"
            >
              <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
              <p className="text-sm text-white/70">{rec}</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
