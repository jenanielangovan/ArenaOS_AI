"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, Clock, Users, ArrowRight, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader, AIThinking, GlassCard } from "@/components/shared/ai-components";
import { generateQueuePrediction } from "@/lib/ai-helpers";

export default function QueueOptimizerPage() {
  const [queues, setQueues] = useState<ReturnType<typeof generateQueuePrediction>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => { setQueues(generateQueuePrediction()); setLoading(false); }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const chartData = queues.map((q) => ({ name: q.location.split(" ").slice(0, 2).join(" "), current: q.currentWait, predicted: q.predictedWait }));

  return (
    <div className="space-y-6">
      <PageHeader title="AI Queue Optimizer" description="Predict and balance queue wait times across all service points" icon={Zap} />
      {loading && <AIThinking text="Scanning queue sensors and computing optimal distribution..." />}

      {!loading && (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {queues.map((q, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <GlassCard>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-white">{q.location}</h3>
                    <Badge variant={q.currentWait > 10 ? "destructive" : q.currentWait > 5 ? "warning" : "success"}>
                      {q.currentWait} min
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-white/40 mb-1">
                        <span>Current Wait</span>
                        <span>{q.currentWait} min</span>
                      </div>
                      <Progress value={(q.currentWait / 20) * 100} indicatorClassName={q.currentWait > 10 ? "from-red-500 to-orange-500" : ""} />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-white/40 mb-1">
                        <span>Predicted Wait</span>
                        <span>{q.predictedWait} min</span>
                      </div>
                      <Progress value={(q.predictedWait / 25) * 100} indicatorClassName="from-violet-500 to-purple-500" />
                    </div>
                    <div className="flex items-start gap-2 p-2 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                      <ArrowRight className="w-3 h-3 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-cyan-400/80">{q.recommendation}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5 text-cyan-400" /> Wait Time Comparison</CardTitle></CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={11} />
                    <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: "rgba(10,10,26,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }} />
                    <Bar dataKey="current" fill="#06b6d4" name="Current" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="predicted" fill="#8b5cf6" name="Predicted" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
