"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, MapPin, Car, Ticket } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";

const destinations = [
  { label: "My Seat (B-14-22)", icon: Ticket, distance: "120m", time: "3 min" },
  { label: "Nearest Restroom", icon: MapPin, distance: "45m", time: "1 min" },
  { label: "Food Court North", icon: MapPin, distance: "200m", time: "5 min" },
  { label: "Parking Zone B", icon: Car, distance: "350m", time: "8 min" },
  { label: "Gate A Exit", icon: MapPin, distance: "180m", time: "4 min" },
];

export default function ARNavigationPage() {
  const [selectedDest, setSelectedDest] = useState<number | null>(null);
  const [navigating, setNavigating] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader title="AR Navigation" description="Simulated augmented reality navigation through the stadium" icon={Navigation} />

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Select Destination</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {destinations.map((d, i) => (
                <button key={i} onClick={() => { setSelectedDest(i); setNavigating(false); }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedDest === i ? "border-cyan-500/30 bg-cyan-500/10" : "border-white/[0.08] hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <d.icon className={`w-4 h-4 ${selectedDest === i ? "text-cyan-400" : "text-white/40"}`} />
                    <span className="text-sm text-white/70">{d.label}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/40">{d.distance}</p>
                    <p className="text-[10px] text-white/30">{d.time}</p>
                  </div>
                </button>
              ))}
            </div>
            {selectedDest !== null && (
              <Button variant="glow" className="w-full mt-4" onClick={() => setNavigating(true)}>
                Start Navigation
              </Button>
            )}
          </CardContent>
        </Card>

        {/* AR Simulation */}
        <Card>
          <CardHeader><CardTitle>AR View Simulation</CardTitle></CardHeader>
          <CardContent>
            <div className="relative h-80 rounded-xl bg-gradient-to-b from-[#0a0a2a] to-[#050510] border border-white/[0.05] overflow-hidden flex items-center justify-center">
              {!navigating ? (
                <p className="text-white/20 text-sm">Select a destination and start navigation</p>
              ) : (
                <>
                  {/* AR Arrow animations */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    {[0, 1, 2].map((i) => (
                      <motion.div key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: [0, 1, 0], y: [-20, -60, -100] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5 }}
                      >
                        <ArrowUp className="w-8 h-8 text-cyan-400" />
                      </motion.div>
                    ))}
                  </div>
                  {/* Distance overlay */}
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-cyan-400 font-medium">{selectedDest !== null && destinations[selectedDest].label}</p>
                        <p className="text-lg font-bold text-white">{selectedDest !== null && destinations[selectedDest].distance}</p>
                      </div>
                      <Badge variant="success">On Route</Badge>
                    </div>
                  </motion.div>
                  {/* Path markers */}
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div key={i}
                      className="absolute w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.25 }}
                      style={{ left: `${30 + i * 10}%`, bottom: `${20 + i * 15}%` }}
                    />
                  ))}
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
