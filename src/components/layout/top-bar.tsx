"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell, Search, Command, Sparkles, X, ChevronDown, Terminal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { notifications } from "@/lib/mock-data";

const commandPaletteItems = [
  { href: "/dashboard", label: "Command Center" },
  { href: "/dashboard/crowd-flow", label: "Crowd Flow AI" },
  { href: "/dashboard/smart-seating", label: "Smart Seating" },
  { href: "/dashboard/queue-optimizer", label: "Queue Optimizer" },
  { href: "/dashboard/tournament", label: "Tournament" },
  { href: "/dashboard/incidents", label: "Incidents" },
  { href: "/dashboard/vendor", label: "Vendor AI" },
  { href: "/dashboard/fan-companion", label: "Fan Companion" },
  { href: "/dashboard/ad-generator", label: "Ad Generator" },
  { href: "/dashboard/sponsors", label: "Sponsors" },
  { href: "/dashboard/pricing", label: "Dynamic Pricing" },
  { href: "/dashboard/emergency", label: "Emergency Mode" },
  { href: "/dashboard/digital-twin", label: "Digital Twin" },
  { href: "/dashboard/broadcast", label: "Broadcast" },
  { href: "/dashboard/lost-found", label: "Lost & Found" },
  { href: "/dashboard/maintenance", label: "Maintenance" },
  { href: "/dashboard/ar-navigation", label: "AR Navigation" },
  { href: "/dashboard/vip", label: "VIP Experience" },
  { href: "/dashboard/parking", label: "AI Parking" },
  { href: "/dashboard/weather", label: "Weather" },
  { href: "/dashboard/carbon", label: "Carbon Dashboard" },
  { href: "/dashboard/heatmaps", label: "Heatmaps" },
  { href: "/dashboard/emotions", label: "Fan Emotions" },
  { href: "/dashboard/volunteers", label: "Volunteers" },
  { href: "/dashboard/ai-command", label: "AI Command" },
];

export default function TopBar() {
  const router = useRouter();
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut listener for Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setShowSearch((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter items based on query
  const filteredItems = searchQuery
    ? commandPaletteItems.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSelectRoute = (href: string) => {
    router.push(href);
    setShowSearch(false);
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-white/6 bg-[#060612]/80 backdrop-blur-xl flex items-center justify-between px-6 gap-4">
      {/* Search & Command Palette */}
      <div className="flex-1 max-w-xl relative">
        <AnimatePresence>
          {showSearch ? (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2"
            >
              <Input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type to search features (e.g. Carbon, Volunteers)..."
                className="flex-1"
              />
              <Button variant="ghost" size="icon" onClick={() => { setShowSearch(false); setSearchQuery(""); }}>
                <X className="w-4 h-4" />
              </Button>
            </motion.div>
          ) : (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setShowSearch(true)}
              className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/3 border border-white/6 text-white/30 hover:text-white/50 hover:bg-white/5 transition-all duration-200 w-full max-w-md cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="text-sm">Search features (Ctrl+K)...</span>
              <div className="ml-auto flex items-center gap-1 text-[10px] text-white/20">
                <Command className="w-3 h-3" /> K
              </div>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Command Palette Dropdown Search Results */}
        <AnimatePresence>
          {showSearch && filteredItems.length > 0 && (
            <motion.div
              ref={dropdownRef}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="absolute left-0 right-0 top-12 mt-1 z-50 max-h-60 overflow-y-auto rounded-2xl border border-white/8 bg-[#0a0a1a]/95 backdrop-blur-xl p-2 shadow-2xl space-y-1"
            >
              {filteredItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleSelectRoute(item.href)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-sm text-white/70 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all cursor-pointer"
                >
                  <Terminal className="w-4 h-4 text-cyan-400/80" />
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        {/* AI Status */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
          <div className="relative">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          </div>
          <span className="text-xs text-cyan-400 font-medium">AI Active</span>
        </div>

        {/* Live indicator */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/20">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-xs text-red-400 font-medium">LIVE</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-medium">
              {notifications.length}
            </span>
          </Button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 top-12 w-80 rounded-2xl border border-white/8 bg-[#0a0a1a]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
              >
                <div className="p-4 border-b border-white/6 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">Notifications</h3>
                  <Badge variant="destructive">{notifications.length} new</Badge>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="px-4 py-3 border-b border-white/4 hover:bg-white/3 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          n.type === "critical" ? "bg-red-400" :
                          n.type === "warning" ? "bg-amber-400" :
                          n.type === "alert" ? "bg-orange-400" : "bg-blue-400"
                        }`} />
                        <div>
                          <p className="text-sm font-medium text-white/90">{n.title}</p>
                          <p className="text-xs text-white/40 mt-0.5">{n.message}</p>
                          <p className="text-[10px] text-white/20 mt-1">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Avatar */}
        <button className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-white/4 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-xl bg-linear-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
            AO
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-medium text-white/80">Admin</p>
            <p className="text-[10px] text-white/30">Operator</p>
          </div>
          <ChevronDown className="w-3 h-3 text-white/30 hidden md:block" />
        </button>
      </div>
    </header>
  );
}
