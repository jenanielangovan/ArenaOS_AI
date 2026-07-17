"use client";
import React from "react";
import { motion } from "framer-motion";
import { Heart, Smile, Flame, Meh, Trophy, Sparkles, MessageSquare } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { ResponsiveContainer, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, Area } from "recharts";
import { emotionData } from "@/lib/mock-data";

export default function FanEmotionPage() {
  const sentimentStats = [
    { label: "Engagement", value: emotionData.engagement, icon: Trophy, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { label: "Excitement", value: emotionData.excitement, icon: Flame, color: "text-amber-400", bg: "bg-amber-500/10" },
    { label: "Happiness", value: emotionData.happiness, icon: Smile, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Frustration", value: emotionData.frustration, icon: Meh, color: "text-red-400", bg: "bg-red-500/10" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Fan Emotion Dashboard" description="Simulated real-time AI sentiment analysis of fans in the stadium" icon={Heart} />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {sentimentStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="text-center hover:border-white/[0.12]">
              <div className={`w-12 h-12 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-3xl font-extrabold text-white mb-1">{stat.value}%</p>
              <p className="text-xs text-white/40 font-medium uppercase tracking-wider">{stat.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-cyan-400" />
            Halftime Sentiment Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={emotionData.timeline}>
                <defs>
                  <linearGradient id="colorExcitement" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorHappiness" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={12} />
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
                  dataKey="excitement"
                  stroke="#f59e0b"
                  fillOpacity={1}
                  fill="url(#colorExcitement)"
                  strokeWidth={2}
                  name="Excitement"
                />
                <Area
                  type="monotone"
                  dataKey="happiness"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorHappiness)"
                  strokeWidth={2}
                  name="Happiness"
                />
                <Area
                  type="monotone"
                  dataKey="engagement"
                  stroke="#06b6d4"
                  fillOpacity={1}
                  fill="url(#colorEngagement)"
                  strokeWidth={2}
                  name="Engagement"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <GlassCard>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3 className="font-semibold text-white">AI Sentiment Analysis</h3>
        </div>
        <p className="text-sm text-white/70 leading-relaxed">
          Overall fan sentiment is highly positive. A minor spike in frustration (to 15%) was observed in Section C during referee video review at 41m, but resolved immediately. Excitement and Engagement remain at match peaks following Thunder FC&apos;s second half kickoff strategies.
        </p>
      </GlassCard>
    </div>
  );
}
