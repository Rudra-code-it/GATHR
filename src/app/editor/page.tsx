"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layout,
  Code2,
  Image,
  Palette,
  Type,
  Play,
  Save,
  Undo,
  Redo,
  ChevronLeft,
  MoreHorizontal,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";

const panels = [
  { name: "Layout", icon: Layout },
  { name: "Design", icon: Palette },
  { name: "Typography", icon: Type },
  { name: "Media", icon: Image },
  { name: "Code", icon: Code2 },
];

export default function Editor() {
  const [activePanel, setActivePanel] = useState<string | null>("Layout");
  const [selectedElement, setSelectedElement] = useState<string | null>("hero");

  const elements = [
    { id: "hero", label: "Hero section", type: "section" },
    { id: "headline", label: "Headline", type: "text" },
    { id: "cta", label: "CTA button", type: "button" },
    { id: "nav", label: "Navigation", type: "component" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left canvas - interactive preview */}
        <div className="flex-1 relative bg-[#080808] border-r border-white/[0.04] overflow-hidden flex flex-col">
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            <Play className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-medium text-emerald-400">Live preview</span>
          </div>

          <div className="flex-1 relative bg-white/5 p-8 overflow-hidden">
            {/* Interactive canvas */}
            <div
              className="relative w-full h-full max-w-4xl mx-auto"
              style={{
                "--editor-x": "50%",
                "--editor-y": "50%",
              } as React.CSSProperties}
            >
              <div
                className={`absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.1] bg-gradient-to-b from-white/[0.03] to-transparent group cursor-pointer ${selectedElement === "hero" ? "ring-1 ring-[#8b5cf6]/50 shadow-[0_0_40px_rgba(139,92,246,0.15)]" : ""}`}
              >
                <img
                  src="https://images.unsplash.com/photo-1459749411477-64901fa78984?auto=format&fit=crop&w=1200&q=80"
                  alt="Preview"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/[0.8] via-black/[0.3] to-transparent" />
                <div className="absolute bottom-8 left-8 text-white">
                  <h1 className="font-space-grotesk text-3xl md:text-5xl font-bold leading-tight">
                    Your event title
                  </h1>
                  <p className="mt-3 text-zinc-300 max-w-md">
                    Craft moments that move people.
                  </p>
                </div>
              </div>

              {/* Animated selection border when hero selected */}
              {selectedElement === "hero" && (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute inset-0 rounded-2xl border-2 border-[#8b5cf6]/60 pointer-events-none animate-pulse"
                />
              )}

              {/* CTA button element */}
              <div
                className="absolute bottom-8 right-8"
                style={{
                  "--editor-x": "90%",
                  "--editor-y": "90%",
                } as React.CSSProperties}
              >
                <button
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                    selectedElement === "cta"
                      ? "bg-[#8b5cf6] text-white ring-2 ring-[#8b5cf6]/50 scale-105"
                      : "bg-white text-black hover:bg-[#e5e5e5]"
                  }`}
                  onClick={() => setSelectedElement("cta")}
                >
                  Get tickets
                </button>
              </div>
            </div>

            {/* Selection indicator */}
            {selectedElement && (
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.15] bg-white/[0.08] backdrop-blur text-xs font-medium text-zinc-300">
                <div className="w-2 h-2 rounded-full bg-[#8b5cf6]" />
                {selectedElement} selected
              </div>
            )}
          </div>

          {/* Toolbar */}
          <div className="border-t border-white/[0.04] bg-[#0a0a0a]/40 backdrop-blur px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Undo className="h-5 w-5 text-zinc-500 hover:text-white transition-colors" />
              <Redo className="h-5 w-5 text-zinc-500 hover:text-white transition-colors" />
            </div>
            <div className="flex items-center gap-2">
              <Save className="h-5 w-5 text-zinc-500" />
              <span className="text-xs font-medium text-zinc-400">Saved</span>
            </div>
          </div>
        </div>

        {/* Right panel stack */}
        <div className="w-80 border-l border-white/[0.04] bg-[#0a0a0a] flex flex-col">
          <div className="p-4 border-b border-white/[0.04]">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">
              Inspector
            </p>
            <div className="space-y-1">
              {panels.map((panel) => {
                const Icon = panel.icon;
                const active = activePanel === panel.name;
                return (
                  <button
                    key={panel.name}
                    onClick={() => setActivePanel(panel.name)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                      active
                        ? "bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/20"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {panel.name}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence>
            {activePanel === "Layout" && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-6 space-y-5"
              >
                <EditorField label="Section height" value="Full screen" />
                <EditorField label="Content alignment" value="Center" />
                <EditorField label="Video background" value="Enabled" />
              </motion.div>
            )}
            {activePanel === "Design" && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-6 space-y-5"
              >
                <EditorField label="Primary colour" value="#8b5cf6" />
                <EditorField label="Overlay opacity" value="60%" />
                <EditorField label="Border radius" value="24px" />
              </motion.div>
            )}
            {activePanel === "Typography" && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-6 space-y-5"
              >
                <EditorField label="Heading font" value="Space Grotesk" />
                <EditorField label="Body font" value="Inter" />
                <EditorField label="Heading size" value="5xl" />
              </motion.div>
            )}
            {activePanel === "Media" && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-6 space-y-5"
              >
                <EditorField label="Video source" value="Uploaded / AI" />
                <EditorField label="Playback" value="Scroll-controlled" />
                <EditorField label="Poster image" value="Set" />
              </motion.div>
            )}
            {activePanel === "Code" && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-6 space-y-5"
              >
                <div className="rounded-xl bg-black p-4 border border-white/[0.08] font-mono text-xs text-zinc-400 overflow-x-auto">
                  &lt;section class="hero"&gt;<br />
                  &nbsp;&lt;video data-scroll="true" /&gt;<br />
                  &lt;/section&gt;
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto p-4 border-t border-white/[0.04]">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-black font-bold text-sm hover:bg-[#e5e5e5] transition-all">
              <Play className="h-4 w-4" />
              Publish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EditorField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-medium">
        <span className="text-zinc-500">{label}</span>
        <span className="text-zinc-300">{value}</span>
      </div>
      <div className="h-1 w-full rounded-full bg-white/[0.04]" />
    </div>
  );
}
