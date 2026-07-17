"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, Sun, CloudRain, Wind, Thermometer, Eye, AlertTriangle, Sparkles, CheckCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader, GlassCard, AIThinking } from "@/components/shared/ai-components";
import { weatherData } from "@/lib/mock-data";

const weatherIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Sunny: Sun, "Partly Cloudy": Cloud, Cloudy: Cloud, "Light Rain": CloudRain, Rain: CloudRain, Clear: Sun,
};

export default function WeatherPage() {
  const [selectedDay, setSelectedDay] = useState("Today");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string[] | null>(null);

  const handleRunAnalysis = () => {
    setAnalyzing(true);
    setAnalysisResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisResult([
        "Matches scheduled between 3:00 PM - 5:00 PM will face mild rain gusts.",
        "AI Action: Recommended retractable stadium cover closure at 2:30 PM.",
        "Halftime sponsor activations in open areas shifted to the North concourse.",
        "Estimated disruption index: Very Low (0.8/10) with AI mitigations applied.",
      ]);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Weather Planner" description="Weather predictions and schedule adjustments" icon={Cloud} />

      {/* Current Weather */}
      <div className="grid md:grid-cols-6 gap-4">
        <GlassCard className="md:col-span-2 text-center">
          <Sun className="w-12 h-12 text-amber-400 mx-auto mb-2" />
          <p className="text-4xl font-bold text-white">{weatherData.current.temp}°C</p>
          <p className="text-sm text-white/40">{weatherData.current.condition}</p>
        </GlassCard>
        {[
          { label: "Humidity", value: `${weatherData.current.humidity}%`, icon: Cloud },
          { label: "Wind", value: `${weatherData.current.wind} km/h`, icon: Wind },
          { label: "UV Index", value: weatherData.current.uv.toString(), icon: Sun },
          { label: "Visibility", value: `${weatherData.current.visibility} km`, icon: Eye },
        ].map((m, i) => (
          <GlassCard key={m.label} className="text-center">
            <m.icon className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
            <p className="text-xl font-bold text-white">{m.value}</p>
            <p className="text-xs text-white/40">{m.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Forecast */}
        <Card className="md:col-span-2 border-white/8 bg-white/3">
          <CardHeader><CardTitle>Hourly Forecast</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {weatherData.forecast.map((f, i) => {
                const Icon = weatherIcons[f.condition] || Cloud;
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className="text-center p-3 rounded-xl bg-white/2 border border-white/5"
                  >
                    <p className="text-xs text-white/40 mb-2">{f.time}</p>
                    <Icon className="w-6 h-6 mx-auto mb-2 text-white/50" />
                    <p className="text-lg font-bold text-white">{f.temp}°</p>
                    <p className="text-[10px] text-blue-400">{f.rain}% rain</p>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* AI Action Optimizer */}
        <Card className="border-white/8 bg-white/3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-cyan-400" /> AI Schedule Optimizer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-xs text-white/40">Analyze live forecast parameters against tournament slots to mitigate delay risks.</p>
            <Button onClick={handleRunAnalysis} disabled={analyzing} className="w-full">
              Optimize Schedule
            </Button>

            {analyzing && <AIThinking text="Analyzing weather coordinates..." />}

            <AnimatePresence>
              {analysisResult && (
                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-white/70 space-y-2"
                >
                  <p className="font-semibold text-cyan-400 flex items-center gap-1.5"><CheckCircle className="w-4 h-4" /> Optimizations Complete</p>
                  {analysisResult.map((step, idx) => (
                    <p key={idx} className="pl-5 relative before:content-['•'] before:absolute before:left-1 before:text-cyan-400">{step}</p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      {weatherData.alerts.length > 0 && (
        <Card className="border-amber-500/20">
          <CardContent className="p-4">
            {weatherData.alerts.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-amber-400">{a.type}</h3>
                  <p className="text-sm text-white/50">{a.message}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
