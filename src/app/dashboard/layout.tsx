"use client";

import React from "react";
import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/top-bar";
import FloatingAssistant from "@/components/shared/floating-assistant";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050510]">
      <Sidebar />
      <div className="ml-[260px] transition-all duration-300">
        <TopBar />
        <main className="p-6 min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>
      <FloatingAssistant />
    </div>
  );
}
