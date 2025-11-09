"use client";

import { useEffect, useState } from "react";

import TopBar from "@/components/TopBar";
import ThemeToggle from "@/components/ThemeToggle";
import Sidebar, { Category } from "@/components/Sidebar";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import HotPills from "@/components/HotPills";
import FiltersBar from "@/components/FiltersBar";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";

import { useInfinite } from "@/lib/useInfinite";
import { Project } from "@/lib/types";

const CATS: Category[] = ["Gaming", "AI", "Utility", "Social", "Money", "Fun"];
const toParam = (c: Category) => c.toLowerCase();

export default function Page() {
  // active left-tab
  const [active, setActive] = useState<Category>("Gaming");
  // filters for the grid
  const [sort, setSort] = useState("trending"); // "trending" | "new" | "mcap"
  const [q, setQ] = useState("");
  // modal
  const [open, setOpen] = useState<Project | null>(null);

  // Infinite loader for the grid under What’s Hot
  const { items, setItems, setNext, next, loading, sentinelRef } =
    useInfinite<Project>(async (offset) => {
      const url = new URL("/api/projects", window.location.href);
      url.searchParams.set("category", toParam(active));
      url.searchParams.set("sort", sort);
      url.searchParams.set("q", q);
      url.searchParams.set("offset", String(offset));
      url.searchParams.set("limit", "12");
      const r = await fetch(url);
      const j = await r.json();
      return {
        items: (j.data as Project[]) ?? [],
        nextOffset: (j.nextOffset as number | null) ?? null,
      };
    });

  // reload grid when filters change
  useEffect(() => {
    setItems([]);
    setNext(0);
  }, [active, sort, q, setItems, setNext]);

  // sync tab to URL (?tab=gaming)
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("tab", toParam(active));
    history.replaceState({}, "", url);
  }, [active]);

  return (
    <div className="relative overflow-x-hidden">

      {/* --- Top brand bar (how it works / bounties / build app / login) --- */}
      <TopBar />

      {/* --- Sticky search / theme row just under TopBar --- */}
      <div className="sticky top-[52px] z-10 backdrop-blur-sm bg-[color:var(--bg)]/70">
        <div className="container max-w-[1280px] px-4 py-4 flex items-center justify-between">
          <div className="text-[20px] font-bold">dev.fun</div>
          <div className="flex items-center gap-3 w-[520px]">
            <div className="flex-1 flex items-center gap-2 input">
              <svg width="16" height="16" viewBox="0 0 24 24" className="opacity-60">
                <path
                  fill="currentColor"
                  d="m21 20.29l-3.62-3.62A8.52 8.52 0 1 0 18 19.5l3.64 3.64zM4.5 10.5a6 6 0 1 1 6 6a6 6 0 0 1-6-6"
                />
              </svg>
              <input className="bg-transparent outline-none text-sm w-full" placeholder="Search" />
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* --- Main content grid: sidebar + content --- */}
     <div className="container max-w-[1280px] px-4 grid grid-cols-[220px_1fr] gap-6 mt-4">

        {/* Left nav tabs */}
        <Sidebar active={active} onSelect={setActive} />

        {/* Right column */}
        <div className="space-y-8">
          {/* Featured Projects (carousel) */}
          <section aria-label="Featured Projects">
            <h2 className="mb-3">Featured Projects</h2>
            <FeaturedCarousel />
          </section>

          {/* What’s Hot row */}
          <section aria-label="What’s Hot">
            <h2 className="mb-3">What’s Hot</h2>
            <HotPills />
          </section>

          {/* Filters + tabbed grid */}
          <FiltersBar
            active={active}
            onTab={setActive}
            sort={sort}
            onSort={setSort}
            q={q}
            onQ={setQ}
          />

          <h2>{active}</h2>

          <section
            aria-label={`${active} Grid`}
            className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 transition-opacity ${
              loading ? "opacity-60" : "opacity-100"
            }`}
          >
            {items.map((p) => (
              <ProjectCard key={p.id} p={p} onOpen={setOpen} />
            ))}
          </section>

          {/* Infinite scroll sentinel */}
          <div
            ref={sentinelRef}
            className="h-16 flex items-center justify-center text-muted"
          >
            {next !== null ? (loading ? "Loading..." : "Scroll to load more") : "End of list"}
          </div>
        </div>
      </div>

      {/* Quick-view modal */}
      <ProjectModal p={open} onClose={() => setOpen(null)} />
    </div>
  );
}
