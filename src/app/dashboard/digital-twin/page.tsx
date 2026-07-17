"use client";
import React from "react";
import { motion } from "framer-motion";
import { Building2, Users, Shield, Utensils, Car, Zap, Droplets, Sparkles as SparklesIcon, Wrench } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { digitalTwinSections } from "@/lib/mock-data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = { Users, Shield, Utensils, Car, Zap, Droplets, Sparkles: SparklesIcon, Wrench };

export default function DigitalTwinPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Digital Twin" description="Interactive stadium visualization with live system monitoring" icon={Building2} />

      {/* Stadium Visualization */}
      <Card>
        <CardHeader><CardTitle>Stadium Overview</CardTitle></CardHeader>
        <CardContent>
          <div className="relative h-80 rounded-xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.05] overflow-hidden">
            {/* Stadium shape */}
            <div className="absolute inset-8 stadium-shape border-2 border-cyan-500/20 bg-cyan-500/[0.02]" />
            <div className="absolute inset-16 stadium-shape border border-white/10" />
            {/* Sections */}
            {digitalTwinSections.map((s, i) => {
              const angle = (i * 45) * (Math.PI / 180);
              const x = 50 + Math.cos(angle) * 30;
              const y = 50 + Math.sin(angle) * 25;
              return (
                <motion.div key={s.id} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                  className="absolute cursor-pointer group" style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all group-hover:scale-110 ${
                    s.status === "warning" ? "bg-amber-500/10 border-amber-500/20 text-amber-400" : "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
                  }`}>
                    <span className="text-xs font-bold">{s.value}%</span>
                  </div>
                  <p className="text-[10px] text-white/40 text-center mt-1 whitespace-nowrap">{s.label}</p>
                </motion.div>
              );
            })}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/20 animate-pulse">
                <Building2 className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {digitalTwinSections.map((s, i) => {
          const Icon = iconMap[s.icon] || Building2;
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <GlassCard>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${s.status === "warning" ? "text-amber-400" : "text-cyan-400"}`} />
                    <span className="text-sm font-medium text-white">{s.label}</span>
                  </div>
                  <Badge variant={s.status === "warning" ? "warning" : "success"}>
                    {s.status === "warning" ? "Attention" : "Normal"}
                  </Badge>
                </div>
                <div className="text-3xl font-bold text-white mb-2">{s.value}%</div>
                <Progress value={s.value} indicatorClassName={s.value < 60 ? "from-amber-500 to-orange-500" : ""} />
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
