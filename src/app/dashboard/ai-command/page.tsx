"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, Sparkles, RefreshCw, AlertTriangle, ShieldCheck, Flame } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader, AIThinking, AIStreamingText } from "@/components/shared/ai-components";
import { simulateAIResponse, commandCenterResponses } from "@/lib/ai-helpers";

const examplePrompts = [
  { label: "Halftime Congestion", text: "Predict congestion after halftime." },
  { label: "Sponsor Banners", text: "Generate sponsor banners." },
  { label: "Food Shortages", text: "Show food shortages." },
  { label: "Volunteer Deployment", text: "Optimize volunteer deployment." },
  { label: "Medical Dispatch", text: "Find nearest medical team." },
  { label: "Tomorrow's Fixtures", text: "Generate tomorrow's fixtures." },
  { label: "Stadium Health", text: "Summarize stadium health." },
];

export default function AICommandCenterPage() {
  const [prompt, setPrompt] = useState("");
  const [thinking, setThinking] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [recs, setRecs] = useState<string[]>([]);
  const [confidence, setConfidence] = useState<number | null>(null);

  const handleCommandSubmit = async (cmdText?: string) => {
    const textToSubmit = cmdText || prompt;
    if (!textToSubmit.trim() || thinking) return;

    setThinking(true);
    setResponse(null);
    setRecs([]);
    setConfidence(null);

    // Simulate AI thinking and processing
    const result = await simulateAIResponse(textToSubmit, commandCenterResponses);

    setThinking(false);
    setResponse(result.text);
    setRecs(result.recommendations || []);
    setConfidence(result.confidence);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="AI Command Center" description="Unified natural language control panel and automated actions" icon={Terminal} />

      <Card className="border-cyan-500/20 shadow-[0_0_25px_rgba(6,182,212,0.05)] bg-[#070715]/80 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            Natural Language Interface
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. 'Predict congestion after halftime' or 'Find nearest medical team'"
              className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCommandSubmit();
              }}
            />
            <Button onClick={() => handleCommandSubmit()} disabled={thinking} variant="glow">
              <Send className="w-4 h-4" />
            </Button>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap gap-2 pt-2">
            {examplePrompts.map((example) => (
              <button
                key={example.label}
                onClick={() => {
                  setPrompt(example.text);
                  handleCommandSubmit(example.text);
                }}
                className="px-3 py-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] text-xs text-white/50 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all cursor-pointer"
              >
                {example.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <AnimatePresence mode="wait">
        {thinking && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <AIThinking text="Querying operational logs, sensors, and predicting future stadium states..." />
          </motion.div>
        )}

        {response && !thinking && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="border-white/[0.08] bg-white/[0.03]">
              <CardHeader className="border-b border-white/[0.06] flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  AI Synthesis & Recommendation Engine
                </CardTitle>
                {confidence !== null && (
                  <Badge variant="default">
                    Confidence: {(confidence * 100).toFixed(0)}%
                  </Badge>
                )}
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="prose prose-invert max-w-none text-white/80 leading-relaxed text-sm">
                  <AIStreamingText text={response} speed={15} />
                </div>

                {recs.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-white/[0.06]">
                    <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider">Automated AI Task Deployment</h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {recs.map((rec, i) => (
                        <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                          <Badge variant="secondary" className="mt-0.5">Step {i + 1}</Badge>
                          <p className="text-xs text-white/60 font-medium">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
