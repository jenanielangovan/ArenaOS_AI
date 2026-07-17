"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles, ArrowRight, ChevronRight, Users, Shield, Zap, Brain,
  BarChart3, Building2, Trophy, Terminal, Star, Play, Check,
  Globe, Cpu, Eye, Radio,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Events Managed", value: "2,400+", icon: Trophy },
  { label: "Fans Served", value: "18M+", icon: Users },
  { label: "AI Predictions", value: "99.2%", icon: Brain },
  { label: "Response Time", value: "<2s", icon: Zap },
];

const features = [
  { icon: Users, title: "AI Crowd Flow", description: "Predict crowd density and gate congestion with real-time heatmaps and AI recommendations." },
  { icon: Zap, title: "Queue Optimizer", description: "Balance food, ticket, and entry queues with intelligent AI-powered load distribution." },
  { icon: Shield, title: "Incident Detection", description: "AI-prioritized incident reporting with automated staff assignment and status tracking." },
  { icon: Building2, title: "Digital Twin", description: "Interactive stadium visualization with live monitoring of all operational systems." },
  { icon: BarChart3, title: "Dynamic Pricing", description: "AI-driven pricing engine that adjusts based on demand, weather, and real-time data." },
  { icon: Terminal, title: "AI Command Center", description: "Natural language interface to control every aspect of your stadium operations." },
];

const testimonials = [
  { name: "Sarah Mitchell", role: "Operations Director, MetroStadium", text: "ArenaOS AI reduced our incident response time by 67% and increased fan satisfaction scores to an all-time high.", avatar: "SM" },
  { name: "James Chen", role: "CEO, SportsTech Ventures", text: "The AI Command Center alone is worth the investment. It's like having a brilliant operations team available 24/7.", avatar: "JC" },
  { name: "Dr. Emily Rodriguez", role: "Head of Innovation, FIFA", text: "ArenaOS represents the future of stadium management. The predictive capabilities are genuinely groundbreaking.", avatar: "ER" },
];

const sponsors = [
  "TechCorp", "SportsDrink Pro", "AutoDrive", "GameStream", "FreshFoods", "CloudNet",
];

const workflowSteps = [
  { step: "01", title: "Connect", description: "Integrate sensors, cameras, and IoT devices across your venue" },
  { step: "02", title: "Analyze", description: "AI processes millions of data points in real-time" },
  { step: "03", title: "Predict", description: "Predictive models forecast crowd behavior and operational needs" },
  { step: "04", title: "Optimize", description: "Automated actions and recommendations improve every metric" },
];

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#050510] text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#050510]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold">ArenaOS<span className="text-cyan-400"> AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-white/50">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#workflow" className="hover:text-white transition-colors">How it Works</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
          </div>
          <Link href="/dashboard">
            <Button variant="glow" size="sm">
              Launch Dashboard <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-[150px]" />
          <div className="grid-pattern absolute inset-0 opacity-30" />
        </div>

        {/* Animated Stadium */}
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-[500px] h-[300px]">
            {/* Stadium outline */}
            <motion.div
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 stadium-shape border-2 border-cyan-500/20"
            />
            <motion.div
              animate={{ opacity: [0.05, 0.15, 0.05] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute inset-4 stadium-shape border border-blue-500/20"
            />
            {/* Orbiting dots */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                animate={{
                  x: [
                    Math.cos((i * Math.PI) / 3) * 200,
                    Math.cos((i * Math.PI) / 3 + Math.PI) * 200,
                    Math.cos((i * Math.PI) / 3) * 200,
                  ],
                  y: [
                    Math.sin((i * Math.PI) / 3) * 120,
                    Math.sin((i * Math.PI) / 3 + Math.PI) * 120,
                    Math.sin((i * Math.PI) / 3) * 120,
                  ],
                }}
                transition={{ duration: 8 + i, repeat: Infinity, ease: "linear" }}
              />
            ))}
            {/* Center glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl animate-pulse" />
          </div>
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 mb-8">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-400 font-medium">Powered by Advanced AI</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-black leading-tight mb-6"
          >
            The <span className="gradient-text">AI Operating System</span> for Smart Stadiums
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-10"
          >
            Manage crowds, vendors, security, and operations with cutting-edge AI. One unified platform for tournament management.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/dashboard">
              <Button variant="glow" size="xl">
                <Play className="w-5 h-5" /> Launch Command Center
              </Button>
            </Link>
            <a href="#features">
              <Button variant="outline" size="xl">
                Explore Features <ChevronRight className="w-5 h-5" />
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
        >
          <span className="text-xs">Scroll to explore</span>
          <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
              >
                <stat.icon className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-white/40">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm font-medium uppercase tracking-wider">Features</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
              Everything you need to <span className="gradient-text">run a smart stadium</span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto">
              24+ AI-powered features working together to create the ultimate stadium operating system.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm hover:border-cyan-500/20 hover:bg-cyan-500/[0.03] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Workflow */}
      <section id="workflow" className="py-20 relative">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm font-medium uppercase tracking-wider">How It Works</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
              AI-powered <span className="gradient-text">workflow</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {workflowSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
              >
                <div className="text-5xl font-black text-white/[0.05] mb-4">{step.step}</div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-white/40">{step.description}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 text-white/10">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm font-medium uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              Trusted by <span className="gradient-text">industry leaders</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-white/60 mb-6 text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-white/30">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="py-16 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-white/20 mb-8 uppercase tracking-wider">
            Trusted by Leading Organizations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {sponsors.map((name) => (
              <motion.div
                key={name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-white/10 hover:text-white/20 transition-colors"
              >
                {name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to <span className="gradient-text">transform</span> your stadium?
            </h2>
            <p className="text-lg text-white/40 mb-10 max-w-2xl mx-auto">
              Join the future of stadium management. Experience the power of AI-driven operations today.
            </p>
            <Link href="/dashboard">
              <Button variant="glow" size="xl">
                <Sparkles className="w-5 h-5" /> Get Started Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold">ArenaOS<span className="text-cyan-400"> AI</span></span>
              </div>
              <p className="text-sm text-white/30 leading-relaxed">
                The AI Operating System for Smart Stadiums and Tournament Management.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-white/30">
                <li className="hover:text-white/50 cursor-pointer transition-colors">Dashboard</li>
                <li className="hover:text-white/50 cursor-pointer transition-colors">AI Features</li>
                <li className="hover:text-white/50 cursor-pointer transition-colors">Analytics</li>
                <li className="hover:text-white/50 cursor-pointer transition-colors">Integrations</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-white/30">
                <li className="hover:text-white/50 cursor-pointer transition-colors">About</li>
                <li className="hover:text-white/50 cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-white/50 cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-white/50 cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-white/30">
                <li className="hover:text-white/50 cursor-pointer transition-colors">Privacy</li>
                <li className="hover:text-white/50 cursor-pointer transition-colors">Terms</li>
                <li className="hover:text-white/50 cursor-pointer transition-colors">Security</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/20">© 2026 ArenaOS AI. All rights reserved.</p>
            <div className="flex items-center gap-4 text-white/20">
              <Globe className="w-4 h-4 hover:text-white/40 cursor-pointer transition-colors" />
              <Cpu className="w-4 h-4 hover:text-white/40 cursor-pointer transition-colors" />
              <Eye className="w-4 h-4 hover:text-white/40 cursor-pointer transition-colors" />
              <Radio className="w-4 h-4 hover:text-white/40 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
