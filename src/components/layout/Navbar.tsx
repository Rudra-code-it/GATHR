"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Play,
  Calendar,
  User,
  Settings,
  Sparkles,
  Camera,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/use-cursor";
import { AnimatePresence, motion } from "framer-motion";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Explore", href: "/explore" },
  { name: "AI Generation", href: "/ai-generation" },
  { name: "Editor", href: "/editor" },
  { name: "Dashboard", href: "/dashboard" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (open && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <nav className="fixed z-50 w-full border-b border-white/[0.06] bg-black/[0.4] backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <div className="w-8 h-8 rounded bg-gradient-to-br from-white to-[#8b5cf6] flex items-center justify-center text-xs font-bold tracking-wider text-black shadow-lg">
            G
          </div>
          <span className="font-space-grotesk font-bold text-xl tracking-tight">
            GATHR
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="transition-colors hover:text-white"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/explore"
            className="px-5 py-2 rounded-full border border-white/[0.15] bg-white/[0.05] text-white transition-all hover:bg-white/[0.1]"
          >
            Browse Events
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button
            className="p-2 rounded-md text-white hover:text-white transition-colors"
            aria-label="Notifications"
          >
            <Camera className="h-5 w-5" />
          </button>
          {typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches ? null : (
            <button
              ref={menuRef}
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-md text-white hover:bg-white/[0.1] transition-colors"
              aria-label="Open menu"
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0.001 : 0.25 }}
            className="md:hidden border-b border-white/[0.06] bg-black/[0.8] backdrop-blur-md"
          >
            <div className="px-6 py-4 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 rounded-lg text-base transition-colors hover:bg-white/[0.05] hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-2">
                <Link
                  href="/explore"
                  className="block w-full px-4 py-3 rounded-lg border border-white/[0.1] bg-white/[0.03] text-center text-base font-medium transition-colors hover:bg-white/[0.08]"
                >
                  Browse Events
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
