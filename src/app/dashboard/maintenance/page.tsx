"use client";
import React from "react";
import { motion } from "framer-motion";
import { Wrench, AlertTriangle, Clock, CheckCircle2, Activity } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { maintenanceItems } from "@/lib/mock-data";

export default function MaintenancePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Maintenance Prediction" description="AI predicts equipment failures before they happen" icon={Wrench} />
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <GlassCard className="text-center">
          <Activity className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
          <p className="text-3xl font-bold text-white">78</p>
          <p className="text-sm text-white/40">Overall Score</p>
        </GlassCard>
        <GlassCard className="text-center">
          <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
          <p className="text-3xl font-bold text-white">{maintenanceItems.filter(m => m.severity === "High").length}</p>
          <p className="text-sm text-white/40">Urgent Items</p>
        </GlassCard>
        <GlassCard className="text-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
          <p className="text-3xl font-bold text-white">{maintenanceItems.filter(m => m.status === "Scheduled").length}</p>
          <p className="text-sm text-white/40">Scheduled</p>
        </GlassCard>
      </div>
      <Card>
        <CardHeader><CardTitle>Predictive Maintenance Items</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {maintenanceItems.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    item.severity === "High" ? "bg-red-500/10 text-red-400" : item.severity === "Medium" ? "bg-amber-500/10 text-amber-400" : "bg-blue-500/10 text-blue-400"
                  }`}><Wrench className="w-5 h-5" /></div>
                  <div>
                    <h3 className="text-sm font-medium text-white">{item.item}</h3>
                    <p className="text-xs text-white/30">{item.location} • {item.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden md:block w-32">
                    <div className="flex justify-between text-xs text-white/40 mb-1"><span>Health</span><span>{item.score}%</span></div>
                    <Progress value={item.score} indicatorClassName={item.score < 50 ? "from-red-500 to-orange-500" : item.score < 70 ? "from-amber-500 to-yellow-500" : ""} />
                  </div>
                  <div className="text-right hidden md:block">
                    <p className="text-xs text-white/40">Predicted Failure</p>
                    <p className="text-sm text-white/70">{item.predictedFailure}</p>
                  </div>
                  <Badge variant={item.status === "Urgent" ? "destructive" : item.status === "Scheduled" ? "info" : "warning"}>{item.status}</Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
