"use client";
import { projects } from "@/lib/data";
import { motion } from "framer-motion";

export default function HeroCarousel() {
  const featured = projects.filter(p => p.featured).slice(0, 4);
  return (
    <div className="relative overflow-x-auto no-scrollbar">
      <div className="flex gap-4 min-w-full">
        {featured.map(p => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.01 }}
            className="min-w-full md:min-w-[48%] lg:min-w-[32%] rounded-card soft-border bg-gradient-to-tr from-black to-black/40 p-5"
          >
            <div className="flex items-center gap-4">
              <img src={p.logo} className="h-12 w-12 rounded-lg" alt="" />
              <div className="flex-1">
                <h2 className="text-xl font-bold">{p.name}</h2>
                <p className="text-sm text-muted">{p.tagline}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
