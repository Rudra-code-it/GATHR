"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Calendar, MapPin, Clock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { EventCard } from "@/components/event/EventCard";
import { CursorGlow } from "@/components/cinematic/CursorGlow";
import { ScrollControlledVideo } from "@/components/cinematic/ScrollControlledVideo";
import { staggerReveal } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const featuredEvents = [
  {
    title: "Horizon",
    category: "Music",
    date: "Oct 18, 2026",
    location: "Los Angeles",
    image: "https://images.unsplash.com/photo-1459749411477-64901fa78984?auto=format&fit=crop&w=800&q=80",
    description: "An immersive audio-visual experience at the edge of sound.",
  },
  {
    title: "Apex",
    category: "Technology",
    date: "Nov 5, 2026",
    location: "San Francisco",
    image: "https://images.unsplash.com/photo-1535399789929-2d9d200677e3?auto=format&fit=crop&w=800&q=80",
    description: "The future of interactive media, presented live.",
  },
  {
    title: "Velvet",
    category: "Art",
    date: "Nov 20, 2026",
    location: "New York",
    image: "https://images.unsplash.com/photo-1516338939285-e9e00d61e7b0?auto=format&fit=crop&w=800&q=80",
    description: "A curated gallery of contemporary digital art.",
  },
];

// Static event website cards - do not move on hover
const staticEvents = [
  {
    id: 101,
    title: "Horizon",
    category: "Music",
    date: "Oct 18, 2026",
    time: "20:00",
    location: "Los Angeles, CA",
    image: "https://images.unsplash.com/photo-1459749411477-64901fa78984?auto=format&fit=crop&w=800&q=80",
    description: "An immersive audio-visual experience at the edge of sound.",
    price: "$45",
  },
  {
    id: 102,
    title: "Apex",
    category: "Technology",
    date: "Nov 5, 2026",
    time: "19:00",
    location: "San Francisco, CA",
    image: "https://images.unsplash.com/photo-1535399789929-2d9d200677e3?auto=format&fit=crop&w=800&q=80",
    description: "The future of interactive media, presented live.",
    price: "$75",
  },
  {
    id: 103,
    title: "Velvet",
    category: "Art",
    date: "Nov 20, 2026",
    time: "18:00",
    location: "New York, NY",
    image: "https://images.unsplash.com/photo-1516338939285-e9e00d61e7b0?auto=format&fit=crop&w=800&q=80",
    description: "A curated gallery of contemporary digital art.",
    price: "$30",
  },
  {
    id: 104,
    title: "Echo",
    category: "Film",
    date: "Dec 2, 2026",
    time: "21:00",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    description: "A midnight screening of experimental cinema.",
    price: "$20",
  },
  {
    id: 105,
    title: "Flux",
    category: "Wellness",
    date: "Dec 12, 2026",
    time: "08:00",
    location: "Berlin, DE",
    image: "https://images.unsplash.com/photo-1544367567-0f28b003003b?auto=format&fit=crop&w=800&q=80",
    description: "A sunrise sound bath and guided meditation.",
    price: "$55",
  },
  {
    id: 106,
    title: "Prism",
    category: "Music",
    date: "Jan 15, 2027",
    time: "22:00",
    location: "Tokyo, JP",
    image: "https://images.unsplash.com/photo-1514545559-876327768e02?auto=format&fit=crop&w=800&q=80",
    description: "Electronic audiovisual performance under the stars.",
    price: "$65",
  },
  {
    id: 107,
    title: "Nexus",
    category: "Technology",
    date: "Feb 10, 2027",
    time: "19:30",
    location: "Austin, TX",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    description: "A one-day summit on the intersection of AI and creativity.",
    price: "$90",
  },
  {
    id: 108,
    title: "Lume",
    category: "Art",
    date: "Feb 28, 2027",
    time: "18:00",
    location: "Paris, FR",
    image: "https://images.unsplash.com/photo-1533323727318-0e9b8a2f5e7b?auto=format&fit=crop&w=800&q=80",
    description: "Nocturnal light installations across the city's galleries.",
    price: "$40",
  },
  {
    id: 109,
    title: "Zenith",
    category: "Wellness",
    date: "Mar 8, 2027",
    time: "07:00",
    location: "Bali, ID",
    image: "https://images.unsplash.com/photo-1544367567-0f28b003003b?auto=format&fit=crop&w=800&q=80",
    description: "Sunrise yoga and sound healing retreat by the ocean.",
    price: "$110",
  },
  {
    id: 110,
    title: "Nova",
    category: "Music",
    date: "Mar 22, 2027",
    time: "21:00",
    location: "Sydney, AU",
    image: "https://images.unsplash.com/photo-1509052775126-9ed7e92637a9?auto=format&fit=crop&w=800&q=80",
    description: "An immersive live electronic set under the stars with cutting-edge visuals.",
    price: "$55",
  },
  {
    id: 111,
    title: "Circuit",
    category: "Technology",
    date: "Apr 5, 2027",
    time: "18:30",
    location: "Berlin, DE",
    image: "https://images.unsplash.com/photo-1535399789929-2d9d200677e3?auto=format&fit=crop&w=800&q=80",
    description: "A deep-dive hackathon and tech showcase for builders and innovators.",
    price: "$25",
  },
  {
    id: 112,
    title: "Chroma",
    category: "Art",
    date: "Apr 18, 2027",
    time: "17:00",
    location: "Barcelona, ES",
    image: "https://images.unsplash.com/photo-1516338939285-e9e00d61e7b0?auto=format&fit=crop&w=800&q=80",
    description: "Vibrant contemporary exhibition exploring color and perception in digital art.",
    price: "$35",
  },
  {
    id: 113,
    title: "Reel",
    category: "Film",
    date: "May 1, 2027",
    time: "20:00",
    location: "Toronto, CA",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    description: "Independent film festival featuring emerging directors from around the world.",
    price: "$15",
  },
  {
    id: 114,
    title: "Aura",
    category: "Wellness",
    date: "May 14, 2027",
    time: "09:00",
    location: "Kyoto, JP",
    image: "https://images.unsplash.com/photo-1544367567-0f28b003003b?auto=format&fit=crop&w=800&q=80",
    description: "Mindful morning meditation and breathwork retreat in a serene temple garden.",
    price: "$80",
  },
  {
    id: 115,
    title: "Bassline",
    category: "Music",
    date: "May 30, 2027",
    time: "22:30",
    location: "Amsterdam, NL",
    image: "https://images.unsplash.com/photo-1509052775126-9ed7e92637a9?auto=format&fit=crop&w=800&q=80",
    description: "Underground bass music night with live visual projections and immersive sound.",
    price: "$40",
  },
  {
    id: 116,
    title: "Echoes",
    category: "Film",
    date: "Jun 10, 2027",
    time: "19:00",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    description: "Late-night cinema showcase of experimental and avant-garde short films.",
    price: "$18",
  },
];

export default function Home() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Initial reveal of headline words
    const words = headlineRef.current?.querySelectorAll("span") || [];
    gsap.set(words, { y: 100, opacity: 0 });

    gsap.to(words, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      stagger: 0.06,
      delay: 0.2,
    });
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-black text-white overflow-hidden">
      <Navbar />

      {/* Hero section with scroll-controlled cinematic video */}
      <ScrollControlledVideo
        src="/media/demo/cinematic-hero.webm"
        poster="/media/demo/cinematic-hero-poster.svg"
        overlay="dark-gradient"
        position="cover"
        sectionHeight={700}
        start="top top"
        endMultiplier={1}
      >
        {/* Interactive spotlight that reacts to cursor position */}
        <CursorGlow
          size={500}
          color="rgba(139, 92, 246, 0.35)"
          opacity={0.5}
        />

        <div
          className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-400 backdrop-blur-sm mb-8">
            <span className="relative flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Live now
          </div>

          <h1
            ref={headlineRef}
            className="font-space-grotesk text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-tight mb-8 text-shadow"
          >
            <span className="block">Craft moments</span>
            <span className="block">that move</span>
            <span className="block gradient-text">people.</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed mb-10">
            GATHR is a cinematic event platform for creators who want their
            digital experiences to feel premium, immersive, and unforgettable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/explore"
              className="px-8 py-4 rounded-full border border-white/[0.15] bg-white/[0.05] text-white font-semibold text-base transition-all hover:bg-white/[0.12] hover:-translate-y-[2px]"
            >
              Browse events <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-xs text-zinc-500 uppercase tracking-widest opacity-60 transition-opacity group-hover:opacity-100">
          <div className="w-px h-8 bg-white animate-[bounce_2s_infinite]" />
          Scroll
        </div>
      </ScrollControlledVideo>

      {/* Cinematic section divider */}
      <div className="relative w-full h-[120vh] bg-[#0a0a0a]">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(139,92,246,0.10),transparent_60%)]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <h2 className="font-space-grotesk text-4xl md:text-6xl font-bold mb-12">
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#8b5cf6]">what’s next</span>
          </h2>
          <FeaturedEvents />
        </div>
      </div>

      {/* Static event website cards - these do NOT move */}
      <section className="relative w-full bg-[#0a0a0a] border-t border-white/[0.06] py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.04),transparent_70%)]" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
            <div>
              <h2 className="font-space-grotesk text-3xl md:text-4xl font-bold mb-3">
                Event website cards
              </h2>
              <p className="text-zinc-400 text-sm">
                Static cards that stay in place — no tilt, no movement.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {staticEvents.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FeaturedEvents() {
  const cardsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const cards = cardsRef.current?.querySelectorAll("li") || [];
    staggerReveal(Array.from(cards), {
      delay: 0.2,
      stagger: 0.15,
      start: "top 80%",
    });
  }, []);

  return (
    <ul ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {featuredEvents.map((event) => (
        <li key={event.title} className="relative flex flex-col h-full rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.03] shadow-sm">
          <div className="relative h-48 overflow-hidden">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/[0.7] via-black/[0.2] to-transparent" />
            <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/[0.2] bg-black/[0.4] backdrop-blur px-3 py-1 text-[10px] font-medium text-zinc-200 uppercase tracking-wider">
              <Calendar className="h-3 w-3" />
              {event.category}
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-space-grotesk text-xl font-bold">{event.title}</h3>
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                {event.date}
              </span>
            </div>
            <p className="text-zinc-400 text-sm mb-6 line-clamp-2 flex-1">{event.description}</p>
            <div className="mt-auto pt-4 border-t border-white/[0.06] flex items-center gap-3 text-xs text-zinc-500">
              <MapPin className="h-3 w-3" />
              <span>{event.location}</span>
              <div className="w-px h-3 bg-white/[0.2]" />
              <Clock className="h-4 w-4" />
              <span>Doors 20:00</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
