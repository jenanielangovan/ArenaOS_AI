"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Users, Ticket, Trophy, AlertTriangle, Store,
  MessageSquare, Image, Handshake, DollarSign, ShieldAlert, Building2,
  Radio, Search, Wrench, Navigation, Crown, Car, Cloud, Leaf,
  Map, Heart, UserCheck, Terminal, ChevronLeft, ChevronRight,
  Sparkles, Zap,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Command Center", icon: LayoutDashboard },
  { href: "/dashboard/crowd-flow", label: "Crowd Flow AI", icon: Users },
  { href: "/dashboard/smart-seating", label: "Smart Seating", icon: Ticket },
  { href: "/dashboard/queue-optimizer", label: "Queue Optimizer", icon: Zap },
  { href: "/dashboard/tournament", label: "Tournament", icon: Trophy },
  { href: "/dashboard/incidents", label: "Incidents", icon: AlertTriangle },
  { href: "/dashboard/vendor", label: "Vendor AI", icon: Store },
  { href: "/dashboard/fan-companion", label: "Fan Companion", icon: MessageSquare },
  { href: "/dashboard/ad-generator", label: "Ad Generator", icon: Image },
  { href: "/dashboard/sponsors", label: "Sponsors", icon: Handshake },
  { href: "/dashboard/pricing", label: "Dynamic Pricing", icon: DollarSign },
  { href: "/dashboard/emergency", label: "Emergency Mode", icon: ShieldAlert },
  { href: "/dashboard/digital-twin", label: "Digital Twin", icon: Building2 },
  { href: "/dashboard/broadcast", label: "Broadcast", icon: Radio },
  { href: "/dashboard/lost-found", label: "Lost & Found", icon: Search },
  { href: "/dashboard/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/dashboard/ar-navigation", label: "AR Navigation", icon: Navigation },
  { href: "/dashboard/vip", label: "VIP Experience", icon: Crown },
  { href: "/dashboard/parking", label: "AI Parking", icon: Car },
  { href: "/dashboard/weather", label: "Weather", icon: Cloud },
  { href: "/dashboard/carbon", label: "Carbon Dashboard", icon: Leaf },
  { href: "/dashboard/heatmaps", label: "Heatmaps", icon: Map },
  { href: "/dashboard/emotions", label: "Fan Emotions", icon: Heart },
  { href: "/dashboard/volunteers", label: "Volunteers", icon: UserCheck },
  { href: "/dashboard/ai-command", label: "AI Command", icon: Terminal },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 bottom-0 z-40 flex flex-col border-r border-white/6 bg-[#060612]/90 backdrop-blur-xl"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/6">
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#060612] animate-pulse" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h1 className="text-base font-bold bg-linear-to-r from-white to-white/70 bg-clip-text text-transparent">
                ArenaOS
              </h1>
              <p className="text-[10px] text-cyan-400/80 font-medium tracking-wider uppercase">
                AI Platform
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all duration-200 group cursor-pointer",
                  isActive
                    ? "text-cyan-400 bg-cyan-500/10"
                    : "text-white/50 hover:text-white/80 hover:bg-white/4"
                )}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <Icon className={cn("w-[18px] h-[18px] shrink-0", isActive && "drop-shadow-[0_0_6px_rgba(6,182,212,0.5)]")} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="truncate"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Collapse Button */}
      <div className="p-3 border-t border-white/6">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-white/40 hover:text-white/70 hover:bg-white/4 transition-all duration-200"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </button>
      </div>
    </motion.aside>
  );
}
