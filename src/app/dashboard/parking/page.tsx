"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, MapPin, Navigation, Search, CheckCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { parkingData } from "@/lib/mock-data";

export default function ParkingPage() {
  const [vehicleQuery, setVehicleQuery] = useState("");
  const [vehicleResult, setVehicleResult] = useState<string | null>(null);
  const [exitRoute, setExitRoute] = useState<string[] | null>(null);

  const handleFindCar = () => {
    if (!vehicleQuery.trim()) return;
    const spots = ["Zone A, Spot 120 (Level 1)", "Zone B, Spot 434 (Level 2)", "Zone C, Spot 98 (Ground Floor)", "Zone D, Spot 711 (Roof Level)"];
    const randomSpot = spots[Math.abs(vehicleQuery.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)) % spots.length];
    setVehicleResult(`Vehicle located: ${randomSpot}. Approx. 4 minutes walk from Section C Gate.`);
  };

  const handlePlanExit = () => {
    setExitRoute([
      "AI Exit Route Generated at 10:24 PM",
      "Depart via South Parking Ramp to bypass East Wing bottlenecks.",
      "Merge onto Boulevard South toward Highway 10 (Current delay: < 2 mins).",
      "Avoid North exit road (congested, estimated delay: 18 mins).",
    ]);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="AI Parking" description="Smart parking allocation and vehicle management" icon={Car} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <GlassCard className="text-center"><p className="text-3xl font-bold text-white">{parkingData.totalSpots.toLocaleString()}</p><p className="text-sm text-white/40">Total Spots</p></GlassCard>
        <GlassCard className="text-center"><p className="text-3xl font-bold text-cyan-400">{parkingData.occupied.toLocaleString()}</p><p className="text-sm text-white/40">Occupied</p></GlassCard>
        <GlassCard className="text-center"><p className="text-3xl font-bold text-emerald-400">{(parkingData.totalSpots - parkingData.occupied).toLocaleString()}</p><p className="text-sm text-white/40">Available</p></GlassCard>
        <GlassCard className="text-center"><p className="text-3xl font-bold text-amber-400">{Math.round((parkingData.occupied / parkingData.totalSpots) * 100)}%</p><p className="text-sm text-white/40">Occupancy</p></GlassCard>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Zones */}
        <Card className="md:col-span-2 border-white/8 bg-white/3">
          <CardHeader><CardTitle className="flex items-center gap-2"><MapPin className="w-5 h-5 text-cyan-400" /> Parking Zones</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {parkingData.zones.map((zone, i) => (
                <motion.div key={zone.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/2 border border-white/5"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      zone.occupied / zone.total > 0.9 ? "bg-red-500/10 text-red-400" : "bg-cyan-500/10 text-cyan-400"
                    }`}><Car className="w-5 h-5" /></div>
                    <div>
                      <h3 className="text-sm font-medium text-white">{zone.name}</h3>
                      <p className="text-xs text-white/30">{zone.distance}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 hidden sm:block">
                      <div className="flex justify-between text-xs text-white/40 mb-1">
                        <span>{zone.occupied}/{zone.total}</span>
                        <span>{Math.round((zone.occupied / zone.total) * 100)}%</span>
                      </div>
                      <Progress value={(zone.occupied / zone.total) * 100} indicatorClassName={zone.occupied / zone.total > 0.9 ? "from-red-500 to-orange-500" : ""} />
                    </div>
                    <Badge variant={zone.total - zone.occupied > 100 ? "success" : zone.total - zone.occupied > 0 ? "warning" : "destructive"}>
                      {zone.total - zone.occupied} free
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Tools */}
        <div className="space-y-6">
          <Card className="border-white/8 bg-white/3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Search className="w-5 h-5 text-cyan-400" /> Vehicle Finder</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <input
                value={vehicleQuery}
                onChange={(e) => setVehicleQuery(e.target.value)}
                placeholder="Enter License Plate or Ticket ID..."
                className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
              />
              <Button onClick={handleFindCar} disabled={!vehicleQuery.trim()} className="w-full">
                Locate Car
              </Button>
              <AnimatePresence>
                {vehicleResult && (
                  <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300 flex items-start gap-2"
                  >
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{vehicleResult}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>

          <Card className="border-white/8 bg-white/3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Navigation className="w-5 h-5 text-cyan-400" /> Smart Exit Routing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-white/40">AI-optimized routes minimize departure delays based on real-time traffic flow.</p>
              <Button variant="outline" onClick={handlePlanExit} className="w-full">
                Plan Exit Route
              </Button>
              <AnimatePresence>
                {exitRoute && (
                  <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-white/70 space-y-2"
                  >
                    {exitRoute.map((step, idx) => (
                      <p key={idx} className={idx === 0 ? "font-semibold text-emerald-400" : ""}>{step}</p>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
