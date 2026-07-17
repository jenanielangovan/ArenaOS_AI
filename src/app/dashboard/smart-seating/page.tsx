"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Ticket, Star, Accessibility, Sun, Users, DollarSign, Baby, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader, GlassCard, AIThinking } from "@/components/shared/ai-components";
import { generateSeatRecommendation } from "@/lib/ai-helpers";

export default function SmartSeatingPage() {
  const [preferences, setPreferences] = useState({ budget: "standard", accessibility: false, family: false });
  const [recommendations, setRecommendations] = useState<ReturnType<typeof generateSeatRecommendation>[]>([]);
  const [loading, setLoading] = useState(false);

  const generateRecs = () => {
    setLoading(true);
    setTimeout(() => {
      setRecommendations(Array.from({ length: 4 }, () => generateSeatRecommendation(preferences)));
      setLoading(false);
    }, 1500);
  };

  const sectionMap = React.useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      section: String.fromCharCode(65 + i),
      occupancy: 45 + ((i * 7) % 35),
      available: 50 + ((i * 23) % 120),
    }));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader title="AI Smart Seating" description="Intelligent seat recommendations based on your preferences" icon={Ticket} />

      {/* Preferences */}
      <Card>
        <CardHeader><CardTitle>Your Preferences</CardTitle></CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            {["budget", "standard", "premium"].map((b) => (
              <button key={b} onClick={() => setPreferences({ ...preferences, budget: b })}
                className={`p-4 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                  preferences.budget === b ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400" : "border-white/[0.08] bg-white/[0.03] text-white/50 hover:bg-white/[0.05]"
                }`}
              >
                <DollarSign className="w-5 h-5 mb-2" />
                {b.charAt(0).toUpperCase() + b.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mb-4">
            <button onClick={() => setPreferences({ ...preferences, accessibility: !preferences.accessibility })}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition-all cursor-pointer ${
                preferences.accessibility ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400" : "border-white/[0.08] text-white/50"
              }`}
            >
              <Accessibility className="w-4 h-4" /> Accessible
            </button>
            <button onClick={() => setPreferences({ ...preferences, family: !preferences.family })}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition-all cursor-pointer ${
                preferences.family ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400" : "border-white/[0.08] text-white/50"
              }`}
            >
              <Baby className="w-4 h-4" /> Family Friendly
            </button>
          </div>
          <Button onClick={generateRecs} variant="glow">Generate AI Recommendations</Button>
        </CardContent>
      </Card>

      {loading && <AIThinking text="Analyzing seat availability, visibility angles, and crowd density..." />}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          {recommendations.map((rec, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="hover:border-cyan-500/20">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="default">Section {rec.section}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-bold text-white">{rec.score}/100</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">
                  Section {rec.section}, Row {rec.row}, Seat {rec.seat}
                </h3>
                <p className="text-2xl font-bold text-cyan-400 mb-3">${rec.price}</p>
                <div className="space-y-2">
                  {rec.reasons.map((reason, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-white/50">
                      <ArrowRight className="w-3 h-3 text-cyan-400" />
                      {reason}
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">Select This Seat</Button>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}

      {/* Stadium Section Map */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Users className="w-5 h-5 text-cyan-400" /> Section Occupancy</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {sectionMap.map((s) => (
              <div key={s.section} className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className={`text-2xl font-bold mb-1 ${s.occupancy > 80 ? "text-red-400" : s.occupancy > 60 ? "text-amber-400" : "text-emerald-400"}`}>
                  {s.section}
                </div>
                <p className="text-xs text-white/40">{s.occupancy}% full</p>
                <p className="text-[10px] text-white/30">{s.available} seats</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
