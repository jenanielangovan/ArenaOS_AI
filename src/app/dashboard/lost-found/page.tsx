"use client";
import React from "react";
import { motion } from "framer-motion";
import { Search, Clock, MapPin, CheckCircle2, AlertCircle, Loader } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { lostAndFoundItems } from "@/lib/mock-data";
import { getTimeAgo } from "@/lib/utils";

export default function LostFoundPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Lost & Found" description="AI-powered item matching and tracking" icon={Search} />
      <div className="flex gap-3">
        <Input placeholder="Search lost items..." className="flex-1" />
        <Button variant="glow">Report Lost Item</Button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {lostAndFoundItems.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white">{item.item}</h3>
                <Badge variant={item.status === "Claimed" ? "success" : item.status === "Found" ? "info" : "warning"}>
                  {item.status === "Searching" ? <Loader className="w-3 h-3 mr-1 animate-spin" /> : item.status === "Found" ? <AlertCircle className="w-3 h-3 mr-1" /> : <CheckCircle2 className="w-3 h-3 mr-1" />}
                  {item.status}
                </Badge>
              </div>
              <p className="text-sm text-white/40 mb-2">{item.description}</p>
              <div className="flex items-center gap-4 text-xs text-white/30">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.location}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{getTimeAgo(item.reportedAt)}</span>
              </div>
              {item.matchConfidence > 0 && (
                <div className="mt-3 p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                  <p className="text-xs text-emerald-400">AI Match Confidence: {item.matchConfidence}%</p>
                </div>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
