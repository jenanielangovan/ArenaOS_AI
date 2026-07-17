"use client";
import React from "react";
import { motion } from "framer-motion";
import { Handshake, TrendingUp, DollarSign, Users, Target } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { sponsors } from "@/lib/mock-data";

export default function SponsorsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Sponsor Matchmaking" description="Find the perfect sponsors based on audience, demographics, and ROI" icon={Handshake} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sponsors.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white">{s.name}</h3>
                <Badge variant={s.tier === "Platinum" ? "default" : s.tier === "Gold" ? "warning" : "secondary"}>{s.tier}</Badge>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm"><span className="text-white/40">Budget</span><span className="text-white font-medium">${(s.budget / 1000).toFixed(0)}K</span></div>
                <div className="flex justify-between text-sm"><span className="text-white/40">Expected ROI</span><span className="text-emerald-400 font-medium">{s.roi}%</span></div>
                <div className="flex justify-between text-sm"><span className="text-white/40">Audience</span><span className="text-white/70">{s.audience}</span></div>
                <div>
                  <div className="flex justify-between text-xs text-white/40 mb-1"><span>AI Match Score</span><span>{s.matchScore}%</span></div>
                  <Progress value={s.matchScore} />
                </div>
              </div>
              <Button variant="outline" className="w-full" size="sm">View Proposal</Button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
