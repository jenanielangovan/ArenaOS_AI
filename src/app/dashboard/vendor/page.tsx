"use client";

import React from "react";
import { motion } from "framer-motion";
import { Store, TrendingUp, Package, Star, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader, GlassCard } from "@/components/shared/ai-components";
import { vendors } from "@/lib/mock-data";

export default function VendorPage() {
  const chartData = vendors.map((v) => ({ name: v.name.split(" ")[0], sales: v.sales, inventory: v.inventory }));

  return (
    <div className="space-y-6">
      <PageHeader title="Vendor AI Assistant" description="Predict inventory, sales, and food demand with AI insights" icon={Store} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vendors.map((v, i) => (
          <motion.div key={v.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white">{v.name}</h3>
                <Badge variant={v.status === "warning" ? "warning" : "success"}>{v.status === "warning" ? "Low Stock" : "Active"}</Badge>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/40 mb-3">
                <span>{v.type}</span> • <span>{v.location}</span>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="p-2 rounded-lg bg-white/[0.03]">
                  <p className="text-xs text-white/40">Sales</p>
                  <p className="text-lg font-bold text-white">${v.sales.toLocaleString()}</p>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03]">
                  <p className="text-xs text-white/40">Peak Hour</p>
                  <p className="text-lg font-bold text-white">{v.peakHour}</p>
                </div>
              </div>
              <div className="mb-3">
                <div className="flex justify-between text-xs text-white/40 mb-1">
                  <span>Inventory</span><span>{v.inventory}%</span>
                </div>
                <Progress value={v.inventory} indicatorClassName={v.inventory < 30 ? "from-red-500 to-orange-500" : v.inventory < 50 ? "from-amber-500 to-yellow-500" : ""} />
              </div>
              <div className="flex items-center gap-1 mb-2">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="text-xs text-white/50">{v.rating}/5</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {v.popularItems.map((item) => (
                  <span key={item} className="px-2 py-0.5 rounded-md bg-white/[0.05] text-[10px] text-white/40">{item}</span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><TrendingUp className="w-5 h-5 text-cyan-400" /> Vendor Performance</CardTitle></CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: "rgba(10,10,26,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }} />
                <Bar dataKey="sales" fill="#06b6d4" name="Sales ($)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
