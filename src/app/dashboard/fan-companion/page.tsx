"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Bot, User, MapPin, Clock, Ticket, Car, UtensilsCrossed } from "lucide-react";
import { PageHeader } from "@/components/shared/ai-components";
import { Button } from "@/components/ui/button";
import { simulateAIResponse, commandCenterResponses } from "@/lib/ai-helpers";

const quickActions = [
  { label: "Where's my seat?", icon: Ticket },
  { label: "Nearest restroom?", icon: MapPin },
  { label: "Food options nearby", icon: UtensilsCrossed },
  { label: "Parking info", icon: Car },
  { label: "Match schedule", icon: Clock },
];

const fanResponses: Record<string, { text: string; confidence: number; processingTime: number }> = {
  seat: { text: "Your seat is in Section B, Row 14, Seat 22. Take the main escalator to Level 2, turn right, and follow signs for Section B. Estimated walk time: 3 minutes.", confidence: 0.95, processingTime: 800 },
  restroom: { text: "The nearest restroom is 45 meters away, located between Sections B and C on Level 2. Current wait time: approximately 2 minutes. Alternative: Level 1 restroom near Gate A (no queue).", confidence: 0.92, processingTime: 700 },
  food: { text: "Nearby food options:\n• Stadium Bites (30m) - Burgers, Hot Dogs — 5 min wait\n• Pizza Paradise (50m) - Pizza, Pasta — 3 min wait\n• Refreshment Hub (40m) - Beverages — 8 min wait (busy)\n\nRecommendation: Pizza Paradise has the shortest wait and highest ratings!", confidence: 0.93, processingTime: 900 },
  parking: { text: "Your vehicle is in Zone B, Spot B-247. After the match, I recommend using Exit 3 (East Gate) for fastest departure. Estimated exit time: 12 minutes via this route vs. 25 minutes via main exit.", confidence: 0.88, processingTime: 800 },
  schedule: { text: "Today's Schedule:\n• 14:00 - Thunder FC vs Phoenix United (LIVE NOW - 34' | 1-0)\n• 16:00 - Storm City vs Eagle Warriors\n• 18:00 - Titan Athletic vs Nova Stars\n• 20:00 - Apex Dynamo vs Blaze Rovers", confidence: 0.97, processingTime: 600 },
};

interface Message { id: string; role: "user" | "assistant"; content: string; }

export default function FanCompanionPage() {
  const [messages, setMessages] = useState<Message[]>([{ id: "1", role: "assistant", content: "Hi! I'm your AI Fan Companion. Ask me anything about the stadium — seats, food, parking, schedules, or navigation!" }]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleSend = async (text?: string) => {
    const msg = text || input;
    if (!msg.trim() || thinking) return;
    setMessages((p) => [...p, { id: Date.now().toString(), role: "user", content: msg }]);
    setInput("");
    setThinking(true);
    const resp = await simulateAIResponse(msg, fanResponses);
    setMessages((p) => [...p, { id: (Date.now() + 1).toString(), role: "assistant", content: resp.text }]);
    setThinking(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="AI Fan Companion" description="Your personal AI assistant for everything stadium-related" icon={MessageSquare} />
      <div className="flex gap-3 flex-wrap">
        {quickActions.map((a) => (
          <Button key={a.label} variant="outline" size="sm" onClick={() => handleSend(a.label)}>
            <a.icon className="w-3 h-3" /> {a.label}
          </Button>
        ))}
      </div>
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl overflow-hidden" style={{ height: "60vh" }}>
        <div className="h-full flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}
              >
                {m.role === "assistant" && <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-3.5 h-3.5 text-white" /></div>}
                <div className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line ${m.role === "user" ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white" : "bg-white/[0.05] border border-white/[0.08] text-white/80"}`}>
                  {m.content}
                </div>
                {m.role === "user" && <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1"><User className="w-3.5 h-3.5 text-white" /></div>}
              </motion.div>
            ))}
            {thinking && <div className="flex gap-2"><div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center"><Bot className="w-3.5 h-3.5 text-white" /></div><div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl px-4 py-3 flex gap-1"><div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" /><div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} /><div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} /></div></div>}
            <div ref={endRef} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="p-3 border-t border-white/[0.06] flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask me anything..." className="flex-1 bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-cyan-400/50" />
            <Button type="submit" size="icon" disabled={thinking}><Send className="w-4 h-4" /></Button>
          </form>
        </div>
      </div>
    </div>
  );
}
