"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sparkles,
  Play,
  Download,
  Monitor,
  Layout,
  Wand2,
  Globe,
  Code2,
  CheckCircle,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: "Describe your event",
    description:
      "Tell us about your event — the vibe, audience, and visual direction.",
    icon: Wand2,
  },
  {
    id: 2,
    title: "AI generates visuals",
    description:
      "Our generation engine creates cinematic video backgrounds and layouts.",
    icon: Sparkles,
  },
  {
    id: 3,
    title: "Customize & publish",
    description:
      "Fine-tune colours, typography, and motion. Publish your event website.",
    icon: Globe,
  },
];

export default function AIGeneration() {
  const [stage, setStage] = useState<"input" | "generating" | "result">(
    "input"
  );
  const [prompt, setPrompt] = useState("");
  const [progress, setProgress] = useState(0);
  const [generated, setGenerated] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setStage("generating");
    setGenerated(false);
    // Simulate generation progress
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 12;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => {
          setStage("result");
          setGenerated(true);
        }, 400);
      }
      setProgress(p);
    }, 150);
    return () => clearInterval(interval);
  };

  // Atmospheric mouse glow on the canvas
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      canvas.style.setProperty("--gen-x", `${x}%`);
      canvas.style.setProperty("--gen-y", `${y}%`);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    if (stage === "result") {
      gsap.to(".result-card", { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 });
    }
  }, [stage]);

  const placeholderEvents = [
    "Electronic music festival · Berlin · 3 nights",
    "Tech product launch · San Francisco · 1 day",
    "Digital art gallery · Tokyo · 2 weeks",
    "Wellness retreat · Bali · 5 days",
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar />

      {/* Atmospheric background */}
      <div ref={canvasRef} className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(900px_600px_at_var(--gen-x,50%)_var(--gen-y,50%),rgba(139,92,246,0.14),transparent_40%)]"
          style={{ transition: "none" }}
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.6)_100%)]"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 lg:py-24">
        <AnimatePresence>
          {stage === "input" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center mb-16"
            >
              <h1 className="font-space-grotesk text-4xl md:text-6xl font-bold tracking-tight mb-6">
                Generate your event website
              </h1>
              <p className="text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed mb-10">
                Describe your event and let GATHR’s AI engine generate a cinematic
                event website with video backgrounds, layouts, and motion —
                tailored to your brand.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <input
                  type="text"
                  placeholder="e.g. electronic music festival with neon visuals"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="flex-1 pl-5 pr-4 py-4 rounded-xl border border-white/[0.1] bg-white/[0.04] text-white placeholder-zinc-600 focus:outline-none focus:border-[#8b5cf6] transition-all"
                />
                <button
                  onClick={handleGenerate}
                  disabled={!prompt.trim()}
                  className="px-10 py-4 rounded-xl bg-white text-black font-bold text-base hover:bg-[#e5e5e5] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Generate
                </button>
              </div>
              <div className="mt-10 flex flex-wrap justify-center gap-4 text-xs text-zinc-500 uppercase tracking-widest">
                {placeholderEvents.map((ev, i) => (
                  <span key={i} className="hover:text-white transition-colors cursor-default select-none">
                    {ev}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {stage === "generating" && (
          <div className="text-center py-20">
            <div className="relative w-full h-64 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-white/[0.08] animate-spin" />
              <div className="absolute inset-0 rounded-full border-t-2 border-[#8b5cf6] animate-spin" />
              <Sparkles className="h-12 w-12 text-[#8b5cf6] relative z-10 animate-pulse" />
            </div>
            <h2 className="mt-8 font-space-grotesk text-2xl font-bold">Generating your experience</h2>
            <p className="mt-2 text-zinc-400">Crafting cinematic visuals and layout…</p>
            <div className="mt-10 w-full max-w-md mx-auto">
              <div className="flex justify-between text-xs text-zinc-500 mb-2">
                <span>Generation progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div ref={progressRef} className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-6 flex gap-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border ${
                      progress >= (i * 33) - 5
                        ? "bg-[#8b5cf6] text-white border-[#8b5cf6]"
                        : "bg-white/[0.04] border-white/[0.1] text-zinc-600"
                    }`}
                  >
                    {i}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {stage === "result" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="col-span-2 lg:col-span-1 relative h-[400px] rounded-2xl overflow-hidden border border-white/[0.08] bg-black group">
              <div className="absolute inset-0 bg-gradient-to-b from-[#8b5cf6]/20 via-transparent to-black" />
              <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_50%_30%,rgba(139,92,246,0.15),transparent_50%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Monitor className="h-20 w-20 text-zinc-700 group-hover:text-white transition-colors" />
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-space-grotesk text-xl font-bold">Generated hero section</h3>
                <p className="text-zinc-400 text-sm mt-1">Cinematic video background with scroll-controlled playback</p>
              </div>
            </div>
            <div className="space-y-6">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: step.id * 0.1 }}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-6 flex gap-4 items-start"
                  >
                    <div className="p-2 rounded-lg bg-white/[0.05] text-[#8b5cf6] flex shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold">{step.title}</h4>
                      <p className="text-sm text-zinc-400 mt-1">{step.description}</p>
                    </div>
                  </motion.div>
                );
              })}
              <button
                className="w-full py-4 rounded-xl bg-[#8b5cf6] text-white font-bold hover:bg-[#7c3aed] transition-all flex items-center justify-center gap-2"
              >
                Publish event website <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {generated && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-full bg-white text-black font-semibold text-sm shadow-[0_0_40px_rgba(255,255,255,0.3)]"
        >
          <CheckCircle className="h-5 w-5 text-emerald-700" />
          Event website published
        </motion.div>
      )}
    </div>
  );
}
