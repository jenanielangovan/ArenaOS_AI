"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users, DollarSign, AlertTriangle, Heart, Shield, Cpu,
  TrendingUp, TrendingDown, Activity, Sparkles, ArrowUpRight,
  BarChart3, Clock, Eye,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MetricCard from "@/components/shared/metric-card";
import {
  stadiumStats, dashboardChartData, realtimeMetrics, incidents,
  notifications, crowdFlowData,
} from "@/lib/mock-data";

const pieData = [
  { name: "General", value: 45, color: "#06b6d4" },
  { name: "Premium", value: 25, color: "#3b82f6" },
  { name: "VIP", value: 15, color: "#8b5cf6" },
  { name: "Family", value: 15, color: "#10b981" },
];

const aiInsights = [
  { text: "Crowd density will peak at Gate B in 15 minutes — consider opening auxiliary lanes", type: "warning" },
  { text: "Beverage inventory at North Court dropping below 25% — trigger restock", type: "alert" },
  { text: "Fan satisfaction score increased 3.2% compared to last event", type: "success" },
  { text: "Weather alert: Rain expected at 17:00, activate covered seating protocols", type: "info" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Command Center</h1>
          <p className="text-white/40 mt-1">Real-time stadium operations overview</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="success">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5 animate-pulse" />
            All Systems Operational
          </Badge>
          <Badge variant="default">
            <Clock className="w-3 h-3 mr-1" />
            {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </Badge>
        </div>
      </motion.div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {realtimeMetrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <MetricCard
              label={metric.label}
              value={metric.value}
              change={metric.change}
              trend={metric.trend}
              icon={[Users, DollarSign, AlertTriangle, Heart, Shield, Cpu][i]}
              prefix={i === 1 ? "$" : ""}
              suffix={i >= 3 ? "%" : ""}
              format={i < 2}
              gradient={[
                "from-cyan-500 to-blue-600",
                "from-emerald-500 to-teal-600",
                "from-amber-500 to-orange-600",
                "from-pink-500 to-rose-600",
                "from-violet-500 to-purple-600",
                "from-blue-500 to-indigo-600",
              ][i]}
            />
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Attendance Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                Weekly Attendance & Revenue
              </CardTitle>
              <Badge variant="secondary">Last 7 Days</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dashboardChartData}>
                  <defs>
                    <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.3)" fontSize={12} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(10,10,26,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "white",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="attendance"
                    stroke="#06b6d4"
                    fillOpacity={1}
                    fill="url(#colorAttendance)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="satisfaction"
                    stroke="#8b5cf6"
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Ticket Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-violet-400" />
              Ticket Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(10,10,26,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "white",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-white/50">{d.name}</span>
                  <span className="text-white/70 ml-auto font-medium">{d.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights & Incidents */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              AI Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {aiInsights.map((insight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex items-start gap-3 p-3 rounded-xl border ${
                    insight.type === "warning"
                      ? "bg-amber-500/5 border-amber-500/10"
                      : insight.type === "alert"
                      ? "bg-red-500/5 border-red-500/10"
                      : insight.type === "success"
                      ? "bg-emerald-500/5 border-emerald-500/10"
                      : "bg-blue-500/5 border-blue-500/10"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                      insight.type === "warning"
                        ? "bg-amber-400"
                        : insight.type === "alert"
                        ? "bg-red-400"
                        : insight.type === "success"
                        ? "bg-emerald-400"
                        : "bg-blue-400"
                    }`}
                  />
                  <p className="text-sm text-white/60">{insight.text}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Incidents */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Recent Incidents
              </CardTitle>
              <Badge variant="warning">{incidents.filter(i => i.status !== "Resolved").length} Active</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {incidents.slice(0, 4).map((incident, i) => (
                <motion.div
                  key={incident.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        incident.priority === "Critical"
                          ? "bg-red-500/10 text-red-400"
                          : incident.priority === "High"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-blue-500/10 text-blue-400"
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80">{incident.type}</p>
                      <p className="text-xs text-white/30">{incident.location}</p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      incident.status === "Resolved"
                        ? "success"
                        : incident.status === "In Progress"
                        ? "warning"
                        : "destructive"
                    }
                  >
                    {incident.status}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Crowd Flow */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              Live Crowd Flow by Gate
            </CardTitle>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-xs text-white/40">Live Feed</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={crowdFlowData.slice(10, 22)}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" stroke="rgba(255,255,255,0.3)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(10,10,26,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    color: "white",
                  }}
                />
                <Bar dataKey="gateA" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Gate A" />
                <Bar dataKey="gateB" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Gate B" />
                <Bar dataKey="gateC" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Gate C" />
                <Bar dataKey="gateD" fill="#10b981" radius={[4, 4, 0, 0]} name="Gate D" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
