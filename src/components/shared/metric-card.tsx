"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn, formatNumber } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: number;
  change?: number;
  trend?: "up" | "down" | "stable";
  icon: LucideIcon;
  prefix?: string;
  suffix?: string;
  format?: boolean;
  gradient?: string;
}

export default function MetricCard({
  label,
  value,
  change,
  trend,
  icon: Icon,
  prefix = "",
  suffix = "",
  format = true,
  gradient = "from-cyan-500 to-blue-600",
}: MetricCardProps) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor =
    trend === "up" ? "text-emerald-400" : trend === "down" ? "text-red-400" : "text-white/30";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="relative group rounded-2xl border border-white/8 bg-white/3 backdrop-blur-xl p-5 overflow-hidden"
    >
      {/* Glow effect on hover */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl",
        `bg-linear-to-br ${gradient}`
      )} style={{ opacity: 0.03 }} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className={cn("w-10 h-10 rounded-xl bg-linear-to-br flex items-center justify-center", gradient)}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          {change !== undefined && (
            <div className={cn("flex items-center gap-1 text-xs font-medium", trendColor)}>
              <TrendIcon className="w-3 h-3" />
              <span>{Math.abs(change)}%</span>
            </div>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-bold text-white">
            {prefix}
            {format ? formatNumber(value) : value}
            {suffix}
          </p>
          <p className="text-sm text-white/40">{label}</p>
        </div>
      </div>
    </motion.div>
  );
}
