"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { UserCheck, Star, MapPin, Bell, Trophy, CheckCircle, Navigation2, RefreshCw } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { volunteers } from "@/lib/mock-data";

export default function VolunteersPage() {
  const [list, setList] = useState(volunteers);
  const [alertNotif, setAlertNotif] = useState<string | null>(null);

  const reassignVolunteer = (id: string) => {
    const updated = list.map((v) => {
      if (v.id === id) {
        setAlertNotif(`AI successfully redeployed ${v.name} to urgent crowd management duty!`);
        return { ...v, status: "Active", location: "Gate A Corridor", tasksCompleted: v.tasksCompleted + 1 };
      }
      return v;
    });
    setList(updated);
  };

  const sortedLeaderboard = [...list].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6">
      <PageHeader title="Volunteer Assignment" description="AI volunteer coordination, task assignment, and GPS tracking" icon={UserCheck} />

      {alertNotif && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            <p className="text-sm font-semibold">{alertNotif}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setAlertNotif(null)} className="text-cyan-400 hover:text-white">Dismiss</Button>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Volunteers Control List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-cyan-400" /> Active Roster
              </span>
              <Badge variant="secondary">{list.length} Volunteers On Duty</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {list.map((v) => (
              <div key={v.id} className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center font-bold text-cyan-400 text-sm">
                    {v.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{v.name}</h4>
                    <p className="text-xs text-white/40">{v.role} • <span className="text-cyan-400/80">{v.location}</span></p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-white/40">{v.tasksCompleted} tasks completed</p>
                    <p className="text-[10px] text-white/30">Active since {v.since}</p>
                  </div>
                  <Badge variant={v.status === "Active" ? "success" : v.status === "Idle" ? "destructive" : "warning"}>
                    {v.status}
                  </Badge>
                  {v.status === "Idle" && (
                    <Button variant="outline" size="sm" onClick={() => reassignVolunteer(v.id)} className="h-8 text-xs border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10">
                      Reassign
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* GPS Tracking Map & Leaderboard */}
        <div className="space-y-6">
          {/* Simulated GPS Location */}
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Navigation2 className="w-5 h-5 text-cyan-400" /> Simulated GPS Map</CardTitle></CardHeader>
            <CardContent>
              <div className="relative h-48 rounded-xl bg-slate-900 border border-white/[0.06] overflow-hidden flex items-center justify-center">
                <div className="absolute inset-4 stadium-shape border-2 border-dashed border-white/10" />
                {list.map((v, i) => {
                  const angle = (i * (360 / list.length)) * (Math.PI / 180);
                  const x = 50 + Math.cos(angle) * 30;
                  const y = 50 + Math.sin(angle) * 25;
                  return (
                    <motion.div key={v.id} className="absolute cursor-pointer" style={{ left: `${x}%`, top: `${y}%` }}
                      whileHover={{ scale: 1.3 }}
                      title={`${v.name} (${v.role})`}
                    >
                      <div className={`w-3 h-3 rounded-full shadow-[0_0_6px_rgba(34,197,94,0.5)] ${
                        v.status === "Idle" ? "bg-red-500" : v.status === "Active" ? "bg-emerald-400" : "bg-amber-400"
                      }`} />
                    </motion.div>
                  );
                })}
                <p className="text-[10px] text-white/30 absolute bottom-2">Real-time GPS tracker status online</p>
              </div>
            </CardContent>
          </Card>

          {/* Performance Leaderboard */}
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Trophy className="w-5 h-5 text-amber-400" /> Leaderboard</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {sortedLeaderboard.slice(0, 4).map((v, i) => (
                <div key={v.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white/40">#{i + 1}</span>
                    <span className="text-white/80">{v.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="font-bold text-white">{v.score} pts</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
