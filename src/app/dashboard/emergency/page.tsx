"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, AlertTriangle, LogOut, Phone, MapPin, Siren } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";

export default function EmergencyPage() {
  const [activated, setActivated] = useState(false);

  const exitRoutes = [
    { gate: "North Exit A", status: "Clear", capacity: 85, time: "4 min" },
    { gate: "East Exit B", status: "Moderate", capacity: 62, time: "6 min" },
    { gate: "South Exit C", status: "Congested", capacity: 34, time: "12 min" },
    { gate: "West Exit D", status: "Clear", capacity: 91, time: "3 min" },
    { gate: "VIP Exit", status: "Clear", capacity: 95, time: "2 min" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Emergency Mode" description="Emergency response, evacuation planning, and coordination" icon={ShieldAlert} />

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`p-6 rounded-2xl border-2 ${activated ? "border-red-500/30 bg-red-500/5" : "border-white/[0.08] bg-white/[0.03]"}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${activated ? "bg-red-500/20 text-red-400 animate-pulse" : "bg-white/[0.05] text-white/40"}`}>
              <Siren className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{activated ? "🚨 EMERGENCY ACTIVE" : "Emergency Mode"}</h2>
              <p className="text-sm text-white/40">{activated ? "All teams notified • Evacuation protocols initiated" : "Activate to initiate emergency protocols"}</p>
            </div>
          </div>
          <Button variant={activated ? "destructive" : "glow"} onClick={() => setActivated(!activated)}>
            {activated ? "Deactivate" : "Activate Emergency"}
          </Button>
        </div>
      </motion.div>

      {activated && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-3 gap-4">
          <GlassCard className="border-red-500/10">
            <Phone className="w-6 h-6 text-red-400 mb-2" />
            <h3 className="font-semibold text-white mb-1">Emergency Services</h3>
            <p className="text-sm text-white/40">All medical teams deployed. Fire dept notified.</p>
          </GlassCard>
          <GlassCard className="border-amber-500/10">
            <LogOut className="w-6 h-6 text-amber-400 mb-2" />
            <h3 className="font-semibold text-white mb-1">Evacuation Active</h3>
            <p className="text-sm text-white/40">Estimated full evacuation: 8 minutes</p>
          </GlassCard>
          <GlassCard className="border-blue-500/10">
            <MapPin className="w-6 h-6 text-blue-400 mb-2" />
            <h3 className="font-semibold text-white mb-1">Safe Zones</h3>
            <p className="text-sm text-white/40">3 assembly points active and staffed</p>
          </GlassCard>
        </motion.div>
      )}

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><LogOut className="w-5 h-5 text-cyan-400" /> Exit Routes & Capacity</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {exitRoutes.map((route, i) => (
              <motion.div key={route.gate} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]"
              >
                <div className="flex items-center gap-3">
                  <LogOut className="w-4 h-4 text-white/40" />
                  <span className="text-sm font-medium text-white">{route.gate}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-white/40">ETA: {route.time}</span>
                  <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className={`h-full rounded-full ${route.capacity > 80 ? "bg-emerald-500" : route.capacity > 50 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${route.capacity}%` }} />
                  </div>
                  <Badge variant={route.status === "Clear" ? "success" : route.status === "Moderate" ? "warning" : "destructive"}>{route.status}</Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Evacuation Map */}
      <Card>
        <CardHeader><CardTitle>Animated Evacuation Map</CardTitle></CardHeader>
        <CardContent>
          <div className="relative h-64 rounded-xl bg-white/[0.02] border border-white/[0.05] overflow-hidden">
            {/* Stadium outline */}
            <div className="absolute inset-8 stadium-shape border-2 border-white/10" />
            <div className="absolute inset-16 stadium-shape border border-white/5" />
            {/* Exit arrows */}
            {[
              { x: "50%", y: "5%", label: "N" },
              { x: "95%", y: "50%", label: "E" },
              { x: "50%", y: "95%", label: "S" },
              { x: "5%", y: "50%", label: "W" },
            ].map((exit, i) => (
              <motion.div key={i} animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                className="absolute w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-xs font-bold"
                style={{ left: exit.x, top: exit.y, transform: "translate(-50%, -50%)" }}
              >{exit.label}</motion.div>
            ))}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="text-xs text-white/30">Stadium Field</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
