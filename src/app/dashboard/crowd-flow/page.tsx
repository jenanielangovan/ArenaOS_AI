"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, ArrowRight, AlertTriangle, TrendingUp, MapPin, Sparkles } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader, GlassCard, AIThinking } from "@/components/shared/ai-components";
import { crowdFlowData, heatmapData } from "@/lib/mock-data";
import { generateCrowdPrediction } from "@/lib/ai-helpers";

export default function CrowdFlowPage() {
  const [predictions, setPredictions] = useState<ReturnType<typeof generateCrowdPrediction>[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPredictions(Array.from({ length: 6 }, (_, i) => generateCrowdPrediction(14 + i)));
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const getHeatColor = (value: number) => {
    if (value > 80) return "bg-red-500/80";
    if (value > 60) return "bg-orange-500/60";
    if (value > 40) return "bg-yellow-500/50";
    if (value > 20) return "bg-green-500/40";
    return "bg-blue-500/20";
  };

  return (
    <div className="space-y-6">
      <PageHeader title="AI Crowd Flow Prediction" description="Real-time crowd density analysis and AI predictions" icon={Users} />

      {loading && <AIThinking text="Analyzing crowd sensor data across all gates..." />}

      {/* Predictions Grid */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {predictions.map((pred, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <GlassCard>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-white/40">{`${14 + i}:00 - ${15 + i}:00`}</span>
                  <Badge variant={pred.risk === "Critical" ? "destructive" : pred.risk === "High" ? "warning" : pred.risk === "Medium" ? "info" : "success"}>
                    {pred.risk} Risk
                  </Badge>
                </div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-3xl font-bold text-white">{pred.density}%</span>
                  <span className="text-sm text-white/40 mb-1">density</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <MapPin className="w-3 h-3" />
                  <span>Peak at {pred.gate}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pred.density}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`h-full rounded-full ${
                      pred.density > 80 ? "bg-red-500" : pred.density > 60 ? "bg-amber-500" : "bg-cyan-500"
                    }`}
                  />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}

      {/* Crowd Flow Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            Crowd Flow Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crowdFlowData}>
                <defs>
                  <linearGradient id="crowdGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" stroke="rgba(255,255,255,0.3)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: "rgba(10,10,26,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }} />
                <Area type="monotone" dataKey="gateA" stroke="#06b6d4" fill="url(#crowdGrad)" strokeWidth={2} name="Gate A" />
                <Area type="monotone" dataKey="predicted" stroke="#8b5cf6" fill="url(#predGrad)" strokeWidth={2} strokeDasharray="5 5" name="AI Predicted" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Animated Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-400" />
            Live Crowd Heatmap
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(20, minmax(0, 1fr))` }}>
              {heatmapData.flat().map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.002 }}
                  className={`w-5 h-5 md:w-6 md:h-6 rounded-sm ${getHeatColor(value)} transition-all duration-500 hover:scale-125 cursor-pointer`}
                  title={`Density: ${value}%`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-white/40">
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-blue-500/20" /> Low</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-green-500/40" /> Moderate</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-yellow-500/50" /> High</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-orange-500/60" /> Very High</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-red-500/80" /> Critical</div>
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" /> AI Recommendations
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            { title: "Open Gate B2", desc: "Auxiliary gate to reduce congestion by 35%", priority: "High" },
            { title: "Deploy Staff to Section C", desc: "4 additional personnel needed for crowd control", priority: "Medium" },
            { title: "Activate Digital Signage", desc: "Redirect foot traffic through East corridor", priority: "Medium" },
            { title: "Prepare Exit Routes", desc: "Pre-position staff at exit gates for post-match rush", priority: "Low" },
          ].map((rec, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-colors cursor-pointer group"
            >
              <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              <div>
                <p className="text-sm font-medium text-white/80">{rec.title}</p>
                <p className="text-xs text-white/40">{rec.desc}</p>
              </div>
              <Badge variant={rec.priority === "High" ? "destructive" : rec.priority === "Medium" ? "warning" : "secondary"} className="ml-auto">
                {rec.priority}
              </Badge>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
