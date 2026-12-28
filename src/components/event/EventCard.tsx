"use client";

import Link from "next/link";
import {
  Calendar,
  MapPin,
  Clock,
  Ticket,
} from "lucide-react";

interface EventCardProps {
  id: string | number;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  image: string;
  description: string;
  price: string;
  href?: string;
}

/**
 * EventCard - a static event website card.
 * Does NOT move, tilt, or animate on hover. It stays still.
 */
export function EventCard({
  id,
  title,
  category,
  date,
  time,
  location,
  image,
  description,
  price,
  href = `/events/${id}`,
}: EventCardProps) {
  return (
    <Link
      href={href}
      className="block h-full"
      aria-label={`View ${title} event`}
    >
      <div
        className="relative flex flex-col h-full rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.03] shadow-sm"
      >
        {/* Event image */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/[0.65] via-black/[0.25] to-transparent" />
          <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/[0.2] bg-black/[0.45] backdrop-blur-sm px-3 py-1 text-[10px] font-medium text-zinc-200 uppercase tracking-wider">
            <MapPin className="h-3 w-3" />
            {location.split(",")[0]}
          </div>
          <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/[0.2] bg-black/[0.45] backdrop-blur-sm px-3 py-1 text-[10px] font-medium text-zinc-200 uppercase tracking-wider">
            <Ticket className="h-3 w-3" />
            {price}
          </div>
        </div>

        {/* Event content */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-space-grotesk text-lg font-bold leading-tight">
              {title}
            </h3>
            <span className="text-[10px] font-bold text-[#8b5cf6] uppercase tracking-wider">
              {category}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
            <Calendar className="h-4 w-4" />
            <span>{date}</span>
            <div className="w-px h-3 bg-white/[0.2]" />
            <Clock className="h-4 w-4" />
            <span>{time}</span>
          </div>
          <p className="text-zinc-400 text-sm line-clamp-2 mb-6 flex-1">
            {description}
          </p>
          </div>
          <div className="mt-auto pt-4 border-t border-white/[0.06] flex items-center gap-3 text-xs text-zinc-500">
            <MapPin className="h-3 w-3" />
            <span>{location}</span>
          </div>
        </div>
    </Link>
  );
}
