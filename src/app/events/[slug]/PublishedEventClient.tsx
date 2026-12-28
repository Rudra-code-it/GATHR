"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Clock,
  Ticket,
  Play,
  ArrowRight,
  Share2,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { CursorGlow } from "@/components/cinematic/CursorGlow";
import { MagneticButton } from "@/components/cinematic/MagneticButton";
import { ParallaxCard } from "@/components/cinematic/ParallaxCard";
import { staggerReveal } from "@/lib/animations";
import type { EventDef } from "./types";

gsap.registerPlugin(ScrollTrigger);

export default function PublishedEventClient({ event }: { event: EventDef }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Apply event-specific colour palette as CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--event-primary", event.palette.primary);
    root.style.setProperty("--event-accent", event.palette.accent);
    root.style.setProperty("--event-dark", event.palette.dark);
    root.style.setProperty("--event-gradient", event.palette.gradient);
  }, [event.palette]);

  // Cinematic scroll storytelling per event
  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = containerRef.current;
    if (!container) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.fromTo(
      ".story-reveal",
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === container) t.kill();
      });
    };
  }, [event, containerRef]);

  // Initial entrance animation for cards
  useEffect(() => {
    const cards = contentRef.current?.querySelectorAll("li") || [];
    staggerReveal(Array.from(cards), {
      delay: 0.1,
      stagger: 0.1,
      start: "top 85%",
    });
  }, [event]);

  return (
    <div className="min-h-screen text-white overflow-x-hidden">
      <Navbar />

      {/* Event-specific atmospheric background */}
      <div
        className="fixed inset-0 -z-10 overflow-hidden"
        style={{ background: event.palette.gradient }}
      >
        <div
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(1000px_700px_at_50%_0%,var(--event-primary)/15,transparent_40%)]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-var(--event-dark) via-transparent to-transparent"
        />
      </div>

      <div ref={containerRef} className="relative z-10">
        {/* Hero - full screen cinematic */}
        <section className="relative flex items-center justify-center w-full h-[90vh] overflow-hidden">
          <div
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1459749411477-64901fa78984?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-var(--event-dark)" />
          <CursorGlow
            size={400}
            color="rgba(139, 92, 246, 0.35)"
            opacity={0.6}
          />

          <div className="relative z-10 px-6 text-center max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.08] px-3 py-1 text-xs font-bold text-white/90 backdrop-blur-sm mb-6 uppercase tracking-widest">
              {event.category}
            </div>
            <h1
              className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight mb-6 text-shadow"
            >
              {event.title}
            </h1>
            <p className="text-lg text-zinc-300 max-w-xl mx-auto leading-relaxed mb-10">
              {event.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="#" className="flex items-center">
                <MagneticButton
                  className="px-10 py-4 rounded-full bg-white text-black font-bold hover:bg-[#e5e5e5] transition-all"
                >
                  Get tickets
                </MagneticButton>
              </Link>
              <button className="px-10 py-4 rounded-full border border-white/[0.2] bg-white/[0.05] text-white font-bold hover:bg-white/[0.1] transition-all">
                Share
              </button>
            </div>
          </div>
        </section>

        {/* Event details */}
        <section className="py-20 px-6 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-8 space-y-12">
              <div className="story-reveal">
                <div className="relative h-64 rounded-2xl overflow-hidden border border-white/[0.08]">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/[0.7] to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="font-bold text-xl">{event.venue}</h3>
                    <p className="text-sm text-zinc-300">{event.location}</p>
                  </div>
                </div>
              </div>

              <div className="story-reveal space-y-6">
                <h2 className="font-space-grotesk text-3xl font-bold tracking-tight">
                  Event details
                </h2>
                <div className="grid grid-cols-2 gap-6 text-sm text-zinc-400">
                  <DetailRow icon={Calendar} label="Date" value={event.date} />
                  <DetailRow icon={Clock} label="Time" value={event.time} />
                  <DetailRow icon={MapPin} label="Venue" value={event.venue} />
                  <DetailRow icon={Ticket} label="Location" value={event.location} />
                </div>
              </div>

              <div className="story-reveal">
                <h2 className="font-space-grotesk text-3xl font-bold tracking-tight mb-6">
                  About
                </h2>
                <p className="text-zinc-400 leading-relaxed text-lg max-w-3xl">
                  {event.description}
                </p>
              </div>
            </div>

            <div className="md:col-span-4 space-y-6">
              <div className="story-reveal">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
                  <h3 className="font-bold text-lg mb-4">Featured speakers</h3>
                  <ul className="space-y-3">
                    {event.speakers.map((speaker, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-zinc-300 border-b border-white/[0.04] pb-2 last:border-0">
                        <div className="w-2 h-2 rounded-full bg-[#8b5cf6] flex-shrink-0" />
                        {speaker}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="story-reveal">
                <div className="rounded-2xl border border-white/[0.1] bg-white/[0.04] p-6">
                  <h3 className="font-bold text-lg mb-4">Get tickets</h3>
                  <div className="space-y-3">
                    <button className="w-full py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-[#e5e5e5] transition-colors">
                      General admission — $45
                    </button>
                    <button className="w-full py-3 rounded-xl border border-white/[0.2] bg-white/[0.05] text-white font-semibold text-sm hover:bg-white/[0.1] transition-colors">
                      VIP — $120
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-4 w-4 text-zinc-600" />
      <span className="text-zinc-500 text-xs uppercase tracking-wider">{label}</span>
      <span className="ml-auto text-right font-medium text-white">{value}</span>
    </div>
  );
}
