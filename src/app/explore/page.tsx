"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Search,
  Filter,
  MapPin,
  Calendar,
  Users,
  Ticket,
  ChevronRight,
} from "lucide-react";
import { ParallaxCard } from "@/components/cinematic/ParallaxCard";
import { staggerReveal } from "@/lib/animations";
import { Navbar } from "@/components/layout/Navbar";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { key: "all", label: "All" },
  { key: "music", label: "Music" },
  { key: "technology", label: "Technology" },
  { key: "art", label: "Art" },
  { key: "film", label: "Film" },
  { key: "wellness", label: "Wellness" },
];

const events = [
  {
    id: 1,
    title: "Horizon",
    category: "Music",
    date: "Oct 18, 2026",
    time: "20:00",
    location: "Los Angeles",
    image: "https://images.unsplash.com/photo-1459749411477-64901fa78984?auto=format&fit=crop&w=800&q=80",
    description: "An immersive audio-visual experience at the edge of sound.",
    price: "$45",
  },
  {
    id: 2,
    title: "Apex",
    category: "Technology",
    date: "Nov 5, 2026",
    time: "19:00",
    location: "San Francisco",
    image: "https://images.unsplash.com/photo-1535399789929-2d9d200677e3?auto=format&fit=crop&w=800&q=80",
    description: "The future of interactive media, presented live.",
    price: "$75",
  },
  {
    id: 3,
    title: "Velvet",
    category: "Art",
    date: "Nov 20, 2026",
    time: "18:00",
    location: "New York",
    image: "https://images.unsplash.com/photo-1516338939285-e9e00d61e7b0?auto=format&fit=crop&w=800&q=80",
    description: "A curated gallery of contemporary digital art.",
    price: "$30",
  },
  {
    id: 4,
    title: "Echo",
    category: "Film",
    date: "Dec 2, 2026",
    time: "21:00",
    location: "London",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    description: "A midnight screening of experimental cinema.",
    price: "$20",
  },
  {
    id: 5,
    title: "Flux",
    category: "Wellness",
    date: "Dec 12, 2026",
    time: "08:00",
    location: "Berlin",
    image: "https://images.unsplash.com/photo-1544367567-0f28b003003b?auto=format&fit=crop&w=800&q=80",
    description: "A sunrise sound bath and guided meditation.",
    price: "$55",
  },
  {
    id: 6,
    title: "Prism",
    category: "Music",
    date: "Jan 15, 2027",
    time: "22:00",
    location: "Tokyo",
    image: "https://images.unsplash.com/photo-1514545559-876327768e02?auto=format&fit=crop&w=800&q=80",
    description: "Electronic audiovisual performance under the stars.",
    price: "$65",
  },
];

export default function Explore() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = events.filter(
    (e) =>
      (activeCategory === "all" || e.category === activeCategory) &&
      e.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const cards = listRef.current?.querySelectorAll("li") || [];
    staggerReveal(Array.from(cards), {
      delay: 0.1,
      stagger: 0.08,
      start: "top 82%",
    });
  }, [filtered, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <header className="relative px-6 pt-20 pb-12 lg:pt-28 lg:pb-20 overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_60%_-10%,rgba(139,92,246,0.18),transparent_50%)]"
        />
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-12">
            <div className="flex-1">
              <h1 className="font-space-grotesk text-4xl md:text-6xl font-bold tracking-tight mb-4">
                Explore events
              </h1>
              <p className="text-zinc-400 text-lg">
                Discover immersive experiences happening around the world.
              </p>
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search events, cities, artists…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 rounded-full border border-white/[0.1] bg-white/[0.04] text-white placeholder-zinc-600 focus:outline-none focus:border-[#8b5cf6] transition-all"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    active
                      ? "bg-white text-black"
                      : "border border-white/[0.12] bg-white/[0.03] text-zinc-300 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" ref={listRef}>
          {filtered.length === 0 ? (
            <div className="col-span-3 py-24 text-center">
              <Filter className="h-10 w-10 mx-auto text-zinc-600 mb-4" />
              <h3 className="text-lg font-medium">No events found</h3>
              <p className="text-zinc-500 mt-2">Try adjusting your search or filters.</p>
            </div>
          ) : (
            filtered.map((event) => (
              <li key={event.id} className="opacity-0">
                <ParallaxCard tilt={5} className="group">
                  <Link
                    href={`/events/${event.id}`}
                    className="block h-full"
                  >
                    <div className="relative h-52 overflow-hidden rounded-2xl">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/[0.8] via-black/[0.2] to-transparent" />
                      <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1 rounded-full border border-white/[0.2] bg-black/[0.4] backdrop-blur px-3 py-1 text-[10px] font-medium text-zinc-200 uppercase tracking-wider">
                        <MapPin className="h-3 w-3" />
                        {event.location.split(",")[0]}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-space-grotesk text-lg font-bold group-hover:text-white transition-colors">
                          {event.title}
                        </h3>
                        <span className="text-xs font-bold text-[#8b5cf6]">
                          {event.price}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                        <div className="w-px h-3 bg-white/[0.2]" />
                        <Users className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <p className="text-zinc-400 text-sm line-clamp-2 mb-6">
                        {event.description}
                      </p>
                      <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
                        <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          {event.category}
                        </div>
                        <Link
                          href={`/events/${event.id}`}
                          className="text-xs font-bold text-white flex items-center gap-1 transition-colors hover:text-[#8b5cf6]"
                        >
                          View event <ChevronRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </Link>
                </ParallaxCard>
              </li>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
