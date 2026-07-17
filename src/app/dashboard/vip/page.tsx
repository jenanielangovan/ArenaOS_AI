"use client";
import React from "react";
import { motion } from "framer-motion";
import { Crown, Star, Car, Utensils, Eye, Calendar, Users } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { vipExperience } from "@/lib/mock-data";

export default function VIPPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="VIP Experience" description="Exclusive dashboard for premium guests and VIP management" icon={Crown} />

      {/* Lounges */}
      <div className="grid md:grid-cols-2 gap-4">
        {vipExperience.lounges.map((l, i) => (
          <motion.div key={l.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard className="hover:border-amber-500/20">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white">{l.name}</h3>
                <Badge variant={l.booked >= l.capacity ? "destructive" : "success"}>
                  {l.booked >= l.capacity ? "Full" : `${l.capacity - l.booked} slots`}
                </Badge>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-bold text-amber-400">${l.price.toLocaleString()}</span>
                <span className="text-xs text-white/30">per event</span>
              </div>
              <div className="mb-3">
                <div className="flex justify-between text-xs text-white/40 mb-1">
                  <span>Occupancy</span><span>{l.booked}/{l.capacity}</span>
                </div>
                <Progress value={(l.booked / l.capacity) * 100} />
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {l.amenities.map((a) => (
                  <span key={a} className="px-2 py-0.5 rounded-md bg-amber-500/5 border border-amber-500/10 text-[10px] text-amber-400/70">{a}</span>
                ))}
              </div>
              <Button variant="outline" size="sm" className="w-full" disabled={l.booked >= l.capacity}>
                {l.booked >= l.capacity ? "Fully Booked" : "Book Now"}
              </Button>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Meet & Greet */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Users className="w-5 h-5 text-amber-400" /> Meet & Greet</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {vipExperience.meetAndGreet.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                    <Star className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{m.player}</p>
                    <p className="text-xs text-white/30">{m.time} • ${m.price}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/40">{m.booked}/{m.slots} booked</span>
                  <Button variant="outline" size="sm" disabled={m.booked >= m.slots}>
                    {m.booked >= m.slots ? "Full" : "Book"}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* VR Stadium Tour Simulation */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Eye className="w-5 h-5 text-cyan-400" /> VR Stadium Tour</CardTitle></CardHeader>
        <CardContent>
          <div className="relative h-48 rounded-xl bg-gradient-to-br from-violet-500/10 to-cyan-500/10 border border-white/[0.08] flex items-center justify-center overflow-hidden">
            <motion.div animate={{ rotateY: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 border-2 border-cyan-500/30 rounded-xl flex items-center justify-center"
            >
              <Eye className="w-8 h-8 text-cyan-400" />
            </motion.div>
            <p className="absolute bottom-4 text-sm text-white/30">360° Virtual Stadium Tour</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
