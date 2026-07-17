"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, Calendar, Users, MapPin, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PageHeader, AIThinking } from "@/components/shared/ai-components";
import { generateFixtures, generateLeagueTable } from "@/lib/ai-helpers";

export default function TournamentPage() {
  const [fixtures, setFixtures] = useState<ReturnType<typeof generateFixtures>>([]);
  const [table, setTable] = useState<ReturnType<typeof generateLeagueTable>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFixtures(generateFixtures());
      setTable(generateLeagueTable());
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const knockoutMatches = [
    { round: "Quarter Final 1", team1: "Thunder FC", team2: "Eagle Warriors", score1: 2, score2: 1 },
    { round: "Quarter Final 2", team1: "Phoenix United", team2: "Storm City", score1: 0, score2: 3 },
    { round: "Semi Final", team1: "Thunder FC", team2: "Storm City", score1: null, score2: null },
    { round: "Final", team1: "TBD", team2: "TBD", score1: null, score2: null },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="AI Tournament Manager" description="Fixtures, league tables, knockout brackets, and scheduling" icon={Trophy} />
      {loading && <AIThinking text="Generating tournament structure and referee assignments..." />}

      {!loading && (
        <Tabs defaultValue="fixtures">
          <TabsList>
            <TabsTrigger value="fixtures">Fixtures</TabsTrigger>
            <TabsTrigger value="table">League Table</TabsTrigger>
            <TabsTrigger value="knockout">Knockout</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>

          <TabsContent value="fixtures">
            <div className="grid gap-4">
              {fixtures.map((f, i) => (
                <motion.div key={f.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                  <Card className="hover:border-cyan-500/10 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6 flex-1">
                          <div className="text-right flex-1">
                            <p className="text-base font-semibold text-white">{f.homeTeam}</p>
                          </div>
                          <div className="flex flex-col items-center gap-1 px-4">
                            <Badge variant={f.status === "Live" ? "destructive" : f.status === "Upcoming" ? "warning" : "secondary"}>
                              {f.status === "Live" && <div className="w-1.5 h-1.5 bg-red-400 rounded-full mr-1 animate-pulse" />}
                              {f.status}
                            </Badge>
                            <span className="text-xs text-white/30">{f.time}</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-base font-semibold text-white">{f.awayTeam}</p>
                          </div>
                        </div>
                        <div className="hidden md:flex items-center gap-4 text-xs text-white/30 ml-4">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{f.date}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{f.venue}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="table">
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/[0.06]">
                        <th className="p-3 text-left text-white/40 font-medium">#</th>
                        <th className="p-3 text-left text-white/40 font-medium">Team</th>
                        <th className="p-3 text-center text-white/40 font-medium">P</th>
                        <th className="p-3 text-center text-white/40 font-medium">W</th>
                        <th className="p-3 text-center text-white/40 font-medium">D</th>
                        <th className="p-3 text-center text-white/40 font-medium">L</th>
                        <th className="p-3 text-center text-white/40 font-medium">GF</th>
                        <th className="p-3 text-center text-white/40 font-medium">GA</th>
                        <th className="p-3 text-center text-white/40 font-medium">Pts</th>
                      </tr>
                    </thead>
                    <tbody>
                      {table.map((t, i) => (
                        <motion.tr key={t.team} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                          className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="p-3 font-bold text-white/60">{t.position}</td>
                          <td className="p-3 font-medium text-white">{t.team}</td>
                          <td className="p-3 text-center text-white/50">{t.played}</td>
                          <td className="p-3 text-center text-emerald-400">{t.won}</td>
                          <td className="p-3 text-center text-white/50">{t.drawn}</td>
                          <td className="p-3 text-center text-red-400">{t.lost}</td>
                          <td className="p-3 text-center text-white/50">{t.gf}</td>
                          <td className="p-3 text-center text-white/50">{t.ga}</td>
                          <td className="p-3 text-center font-bold text-cyan-400">{t.points}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="knockout">
            <div className="space-y-4">
              {knockoutMatches.map((m, i) => (
                <motion.div key={m.round} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-xs text-cyan-400 font-medium mb-2">{m.round}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium flex-1">{m.team1}</span>
                        <div className="flex items-center gap-2 px-4">
                          <span className="text-xl font-bold text-white">{m.score1 ?? "-"}</span>
                          <span className="text-white/20">:</span>
                          <span className="text-xl font-bold text-white">{m.score2 ?? "-"}</span>
                        </div>
                        <span className="text-white font-medium flex-1 text-right">{m.team2}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="schedule">
            <Card>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {["09:00 - Team Practice Sessions", "11:00 - Referee Briefing", "12:00 - Venue Inspection", "13:00 - Gates Open", "14:00 - Match 1 Kickoff", "16:00 - Match 2 Kickoff", "18:00 - Match 3 Kickoff", "20:00 - Match 4 Kickoff", "22:00 - Venue Closing"].map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]"
                    >
                      <Clock className="w-4 h-4 text-cyan-400" />
                      <span className="text-sm text-white/70">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
