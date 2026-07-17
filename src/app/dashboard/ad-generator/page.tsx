"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Image, Sparkles, Monitor, Smartphone, Mail, Ticket as TicketIcon, Globe } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { PageHeader, AIThinking, GlassCard } from "@/components/shared/ai-components";

const formats = [
  { id: "led", label: "LED Banner", icon: Monitor, size: "1920×1080" },
  { id: "social", label: "Social Post", icon: Globe, size: "1080×1080" },
  { id: "billboard", label: "Digital Billboard", icon: Monitor, size: "3840×2160" },
  { id: "mobile", label: "Mobile Banner", icon: Smartphone, size: "640×100" },
  { id: "email", label: "Email Graphic", icon: Mail, size: "600×300" },
  { id: "poster", label: "Match Poster", icon: TicketIcon, size: "1080×1920" },
];

export default function AdGeneratorPage() {
  const [selectedFormats, setSelectedFormats] = useState<string[]>(["led", "social", "billboard"]);
  const [sponsorName, setSponsorName] = useState("SportsDrink Pro");
  const [campaignConcept, setCampaignConcept] = useState("Stay Hydrated. Stay Winning.");
  const [generating, setGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleGenerate = () => {
    if (!sponsorName.trim() || !campaignConcept.trim()) return;
    setGenerating(true);
    setShowResults(false);

    setTimeout(() => {
      // Dynamic generation based on user inputs
      const customAds = [
        {
          title: `${sponsorName} Halftime Special`,
          type: "LED Banner",
          sponsor: sponsorName,
          gradient: "from-blue-600 via-cyan-500 to-teal-400",
          tagline: `${campaignConcept} — Powered by ${sponsorName}`,
        },
        {
          title: `${sponsorName} Fan Engagement`,
          type: "Social Post",
          sponsor: sponsorName,
          gradient: "from-green-500 via-emerald-400 to-cyan-400",
          tagline: `${campaignConcept}`,
        },
        {
          title: `${sponsorName} Main Stadium Screen`,
          type: "Digital Billboard",
          sponsor: sponsorName,
          gradient: "from-violet-600 via-purple-500 to-pink-400",
          tagline: `${campaignConcept} — Visit Zone B`,
        },
      ];
      setResults(customAds);
      setGenerating(false);
      setShowResults(true);
    }, 2000);
  };

  const toggleFormat = (id: string) =>
    setSelectedFormats((p) =>
      p.includes(id) ? p.filter((f) => f !== id) : [...p, id]
    );

  return (
    <div className="space-y-6">
      <PageHeader title="AI Advertisement Generator" description="Generate promotional banners and content automatically for sponsors" icon={Image} />
      
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 border-white/6 bg-white/2">
          <CardHeader>
            <CardTitle className="text-white">Campaign Concept</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs text-white/50 block mb-1">Sponsor Name</label>
              <Input
                value={sponsorName}
                onChange={(e) => setSponsorName(e.target.value)}
                placeholder="e.g. Coca Cola, Tesla"
              />
            </div>
            <div>
              <label className="text-xs text-white/50 block mb-1">Campaign Headline / Promo Offer</label>
              <Input
                value={campaignConcept}
                onChange={(e) => setCampaignConcept(e.target.value)}
                placeholder="e.g. 50% Off During Halftime!"
              />
            </div>
            <Button
              variant="glow"
              onClick={handleGenerate}
              disabled={selectedFormats.length === 0 || !sponsorName.trim() || !campaignConcept.trim()}
              className="w-full"
            >
              <Sparkles className="w-4 h-4" /> Generate Ads
            </Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 border-white/6 bg-white/2">
          <CardHeader>
            <CardTitle className="text-white">Select Target Ad Formats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {formats.map((f) => (
                <button
                  key={f.id}
                  onClick={() => toggleFormat(f.id)}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    selectedFormats.includes(f.id)
                      ? "border-cyan-500/30 bg-cyan-500/10"
                      : "border-white/8 bg-white/3 hover:bg-white/5"
                  }`}
                >
                  <f.icon className={`w-6 h-6 mx-auto mb-2 ${selectedFormats.includes(f.id) ? "text-cyan-400" : "text-white/40"}`} />
                  <p className="text-xs font-medium text-white/70">{f.label}</p>
                  <p className="text-[10px] text-white/30">{f.size}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {generating && <AIThinking text={`Designing ad creatives for ${sponsorName}... Applying brand guidelines...`} />}

      {showResults && (
        <div className="grid md:grid-cols-3 gap-4">
          {results.map((ad, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <GlassCard>
                <div className={`h-40 rounded-xl bg-gradient-to-br ${ad.gradient} flex items-center justify-center mb-4 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative text-center px-4">
                    <p className="text-white font-bold text-lg mb-1">{ad.tagline}</p>
                    <p className="text-white/70 text-xs">ArenaOS AI Championship 2026</p>
                  </div>
                </div>
                <h3 className="font-semibold text-white mb-1">{ad.title}</h3>
                <p className="text-xs text-white/40 mb-3">{ad.sponsor} • {ad.type}</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="default" size="sm" className="flex-1">Deploy</Button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
