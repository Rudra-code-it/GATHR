"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Settings,
  Ticket,
  Play,
  TrendingUp,
  Mail,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";

const sidebarItems = [
  { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Events", icon: Calendar, href: "/dashboard/events" },
  { name: "Attendees", icon: Users, href: "/dashboard/attendees" },
  { name: "Tickets", icon: Ticket, href: "/dashboard/tickets" },
  { name: "Settings", icon: Settings, href: "/dashboard/settings" },
];

const statCards = [
  { label: "Total Events", value: "12", change: "+2 vs last month", icon: Calendar, trend: "up" },
  { label: "Attendees", value: "4.8K", change: "+12% vs last month", icon: Users, trend: "up" },
  { label: "Revenue", value: "$84.2K", change: "+18% vs last month", icon: Ticket, trend: "up" },
  { label: "Avg. Rating", value: "4.9", change: "+0.2 vs last month", icon: Play, trend: "up" },
];

export default function Dashboard() {
  const [active, setActive] = useState("/dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Animate counters on mount
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-counter]");
    els.forEach((el) => {
      const target = parseFloat(el.getAttribute("data-target")!);
      let current = 0;
      const duration = 1000;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        current = target * progress;
        el.textContent = el.getAttribute("data-prefix")!
          ? `${el.getAttribute("data-prefix")}${current.toFixed(
              el.getAttribute("data-decimals") === "0" ? 0 : 1
            )}`
          : current.toFixed(el.getAttribute("data-decimals") === "0" ? 0 : 1);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed inset-y-0 left-0 z-40 w-64 border-r border-white/[0.06] bg-[#0a0a0a] backdrop-blur-md flex flex-col transition-colors duration-300"
            >
              <div className="px-6 py-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-white to-[#8b5cf6] flex items-center justify-center text-xs font-bold tracking-wider text-black shadow-lg">
                    G
                  </div>
                  <span className="font-space-grotesk font-bold text-xl tracking-tight">
                    GATHR
                  </span>
                </div>
              </div>
              <nav className="flex-1 px-4 space-y-1">
                {sidebarItems.map((item) => {
                  const isActive = active === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => {
                        setActive(item.href);
                        setSidebarOpen(false);
                      }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? "bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/20"
                          : "text-zinc-400 hover:text-white hover:bg-white/[0.03]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              <div className="p-4 border-t border-white/[0.06]">
                <Link
                  href="/"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/[0.03] transition-all"
                >
                  <LogOut className="h-5 w-5" />
                  Sign out
                </Link>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <button
          className="md:hidden p-2 text-zinc-400 hover:text-white"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar"
        >
          <LayoutDashboard className="h-6 w-6" />
        </button>

        {/* Main content */}
        <main className="flex-1 w-full">
          <div className="sticky top-0 z-20 bg-[#0a0a0a]/80 backdrop-blur border-b border-white/[0.04]">
            <div className="px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-space-grotesk text-xl font-bold tracking-tight">Overview</h2>
                <p className="text-zinc-500 text-sm">Welcome back. Here is how your events are performing.</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-zinc-500" />
                <span className="text-sm text-zinc-400">notifications@gathr.example</span>
              </div>
            </div>
          </div>

          <div className="px-8 py-10">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {statCards.map((card) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.label}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 rounded-xl bg-white/[0.05] text-zinc-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span
                        data-counter
                        data-target={card.value.replace(/[^0-9.]/g, "")}
                        data-prefix={card.label === "Revenue" ? "$" : card.label === "Avg. Rating" ? "" : card.label === "Attendees" ? "" : ""}
                        data-decimals={card.label === "Avg. Rating" ? "1" : "0"}
                        className="font-space-grotesk text-2xl font-bold"
                      >
                        {card.value}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-emerald-400">{card.change}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Recent events */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] overflow-hidden">
              <div className="px-6 py-5 border-b border-white/[0.04] flex items-center justify-between">
                <h3 className="font-medium">Recent events</h3>
                <Link href="/dashboard/events" className="text-xs font-bold text-[#8b5cf6] hover:text-white transition-colors">
                  View all
                </Link>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {events.slice(0, 4).map((ev) => (
                  <div key={ev.id} className="px-6 py-5 flex items-center gap-4 hover:bg-white/[0.02] transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.05] flex items-center center justify-center text-zinc-400">
                      <Play className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium truncate">{ev.title}</h4>
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                          {ev.status}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 truncate">{ev.date} · {ev.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{ev.attendees}</p>
                      <p className="text-xs text-zinc-500">attendees</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

const events = [
  {
    id: 1,
    title: "Horizon",
    status: "Live",
    date: "Oct 18, 2026",
    location: "Los Angeles",
    attendees: "1.2K",
  },
  {
    id: 2,
    title: "Apex",
    status: "Scheduled",
    date: "Nov 5, 2026",
    location: "San Francisco",
    attendees: "800",
  },
  {
    id: 3,
    title: "Velvet",
    status: "Draft",
    date: "Nov 20, 2026",
    location: "New York",
    attendees: "—",
  },
  {
    id: 4,
    title: "Echo",
    status: "Live",
    date: "Dec 2, 2026",
    location: "London",
    attendees: "650",
  },
];
