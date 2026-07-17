"use client";
import React from "react";
import { motion } from "framer-motion";
import { Radio, MessageSquare, Trophy, Share2, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { broadcastData } from "@/lib/mock-data";

export default function BroadcastPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Broadcast Assistant" description="AI-generated captions, summaries, and social media content" icon={Radio} />
      <Tabs defaultValue="captions">
        <TabsList>
          <TabsTrigger value="captions">Live Captions</TabsTrigger>
          <TabsTrigger value="highlights">Highlights</TabsTrigger>
          <TabsTrigger value="social">Social Media</TabsTrigger>
          <TabsTrigger value="summary">Match Summary</TabsTrigger>
        </TabsList>
        <TabsContent value="captions">
          <Card><CardContent className="p-4 space-y-3">
            {broadcastData.liveCaptions.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.2 }}
                className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-[10px] text-white/30">LIVE CAPTION</span>
                </div>
                <p className="text-sm text-white/80">{c}</p>
              </motion.div>
            ))}
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="highlights">
          <Card><CardContent className="p-4 space-y-2">
            {broadcastData.highlights.map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                className={`flex items-center gap-3 p-3 rounded-xl border ${h.type === "goal" ? "bg-emerald-500/5 border-emerald-500/10" : "bg-white/[0.02] border-white/[0.05]"}`}
              >
                <Badge variant={h.type === "goal" ? "success" : h.type === "card" ? "warning" : "secondary"}>{h.time}</Badge>
                <span className="text-sm text-white/70">{h.event}</span>
              </motion.div>
            ))}
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="social">
          <div className="space-y-3">
            {broadcastData.socialCaptions.map((c, i) => (
              <GlassCard key={i}>
                <div className="flex items-start gap-3">
                  <Share2 className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                  <p className="text-sm text-white/70">{c}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="summary">
          <Card><CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-cyan-400" />
              <h3 className="font-semibold text-white">AI Match Summary</h3>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">{broadcastData.matchSummary}</p>
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
