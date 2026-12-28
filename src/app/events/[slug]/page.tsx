import type { EventDef } from "./types";
import PublishedEventClient from "./PublishedEventClient";

/**
 * Server component for a published event website.
 *
 * Reads the slug from route params (server-side) so no client-side
 * navigation hooks are needed, keeping the route prerender-compatible.
 * All cinematic interactivity lives in PublishedEventClient ("use client").
 */
export default async function PublishedEventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = EVENTS[slug] ?? EVENTS.horizon;

  return <PublishedEventClient event={event} />;
}

export function generateStaticParams() {
  return [
    { slug: "horizon" },
    { slug: "apex" },
    { slug: "velvet" },
  ];
}

const EVENTS: Record<string, EventDef> = {
  horizon: {
    slug: "horizon",
    title: "Horizon",
    category: "Music",
    date: "Oct 18, 2026",
    time: "20:00",
    location: "Los Angeles, CA",
    venue: "The Observatory",
    description:
      "An immersive audio-visual experience at the edge of sound. Horizon blends live electronic music with generative visuals projected across a 270-degree dome.",
    image:
      "https://images.unsplash.com/photo-1459749411477-64901fa78984?auto=format&fit=crop&w=1600&q=80",
    video: "/media/demo/cinematic-hero.webm",
    poster: "/media/demo/cinematic-hero-poster.svg",
    palette: {
      primary: "#8b5cf6",
      accent: "#3b82f6",
      dark: "#0a0a0a",
      gradient: "from-[#8b5cf6]/20 via-transparent to-[#3b82f6]/20",
    },
    motion: "fluid",
    speakers: ["Luna Vega", "Kaito Sato", "Mira Sol"],
  },
  apex: {
    slug: "apex",
    title: "Apex",
    category: "Technology",
    date: "Nov 5, 2026",
    time: "19:00",
    location: "San Francisco, CA",
    venue: "Moscone Center",
    description:
      "The future of interactive media, presented live. Apex brings together creators, engineers, and designers shaping the next generation of digital experiences.",
    image:
      "https://images.unsplash.com/photo-1535399789929-2d9d200677e3?auto=format&fit=crop&w=1600&q=80",
    video: "/media/demo/explore-hero.webm",
    poster: "/media/demo/explore-hero-poster.svg",
    palette: {
      primary: "#3b82f6",
      accent: "#22d3ee",
      dark: "#050507",
      gradient: "from-[#3b82f6]/15 via-transparent to-[#22d3ee]/15",
    },
    motion: "geometric",
    speakers: ["Elena Torres", "Dev Patel", "Sarah Chen"],
  },
  velvet: {
    slug: "velvet",
    title: "Velvet",
    category: "Art",
    date: "Nov 20, 2026",
    time: "18:00",
    location: "New York, NY",
    venue: "The Shed",
    description:
      "A curated gallery of contemporary digital art exploring texture, light, and space in the post-digital age.",
    image:
      "https://images.unsplash.com/photo-1516338939285-e9e00d61e7b0?auto=format&fit=crop&w=1600&q=80",
    video: "/media/demo/cinematic-hero.webm",
    poster: "/media/demo/cinematic-hero-poster.svg",
    palette: {
      primary: "#d946ef",
      accent: "#f472b6",
      dark: "#0a050a",
      gradient: "from-[#d946ef]/15 via-transparent to-[#f472b6]/15",
    },
    motion: "organic",
    speakers: ["Juliette Moreau", "Amir Hassan"],
  },
};
