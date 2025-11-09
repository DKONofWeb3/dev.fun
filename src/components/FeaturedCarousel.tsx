"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { projects } from "@/lib/data";
import { Project } from "@/lib/types";

const AUTOPLAY_MS = 4500;

export default function FeaturedCarousel() {
  const items: Project[] = useMemo(
    () => projects.filter(p => p.featured).slice(0, 6),
    []
  );

  const [index, setIndex] = useState(0);
  const [isDragging, setDragging] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const controls = useAnimation();

  // autoplay
  useEffect(() => {
    const id = setInterval(() => {
      if (!isDragging) next();
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isDragging, index]);

  // animate progress glider
  useEffect(() => {
    if (!progressRef.current) return;
    // reset
    progressRef.current.style.transition = "none";
    progressRef.current.style.transform = "scaleX(0)";
    // start
    requestAnimationFrame(() => {
      if (!progressRef.current) return;
      progressRef.current.style.transition = `transform ${AUTOPLAY_MS}ms linear`;
      progressRef.current.style.transform = "scaleX(1)";
    });
  }, [index]);

  const next = () => setIndex(i => (i + 1) % items.length);
  const prev = () => setIndex(i => (i - 1 + items.length) % items.length);

  // flip enter animation for active card
  useEffect(() => {
    controls.start({
      rotateY: [45, 0],
      opacity: [0, 1],
      transition: { duration: 0.55, ease: "easeOut" }
    });
  }, [index, controls]);

  
  return (
    <section className="space-y-2">
      <div className="relative card p-0 overflow-hidden">
        {/* progress glider top */}
        <div className="absolute left-3 right-3 top-3">
          <div className="w-full bg-[var(--border)]/60 rounded-full overflow-hidden">
            <div ref={progressRef} className="glider" />
          </div>
        </div>

        {/* carousel viewport */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-6 px-6 py-8 perspective-1000"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragStart={() => setDragging(true)}
            onDragEnd={(_, info) => {
              setDragging(false);
              if (info.offset.x < -60) next();
              else if (info.offset.x > 60) prev();
            }}
            animate={{ x: `-${index * 100}%` }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
            style={{ width: `${items.length * 100}%` }}
          >
            {items.map((p, i) => (
              <div key={p.id} className="min-w-full grid grid-cols-2 gap-6">
                {/* Left featured card with gradient */}
                <motion.div
                  className="preserve-3d card relative overflow-hidden flex items-center"
                  animate={index === i ? controls : undefined}
                >
                  <div className="absolute inset-0
                    bg-[radial-gradient(120%_120%_at_0%_0%,rgba(0,255,156,0.25),transparent_40%),radial-gradient(120%_120%_at_100%_0%,rgba(155,92,255,0.20),transparent_40%),radial-gradient(120%_120%_at_100%_100%,rgba(0,229,255,0.18),transparent_40%)]" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/10" />
                  <div className="relative px-8 py-10">
                    <h1 className="mb-2">{p.name.toUpperCase()}</h1>
                    <p className="text-[15px] text-muted">{p.tagline}</p>
                    {p.token && (
                      <div className="mt-4 flex gap-2 text-xs">
                        <span className="chip">{p.token.symbol}</span>
                        <span className="chip">mcap: {p.token.mcap}</span>
                        <span className="chip">vol: {p.token.vol}</span>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Right secondary preview card */}
                <div className="card grid place-items-center">
                  <div className="text-center">
                    <h3 className="text-xl font-semibold">{items[(i+1)%items.length].name}</h3>
                    <p className="text-muted mt-1">{items[(i+1)%items.length].tagline}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* controls (no arrows: nice minimal pills) */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <button
            onClick={prev}
            className="chip hover:opacity-90"
            aria-label="Previous"
          >‹</button>
          <button
            onClick={next}
            className="chip hover:opacity-90"
            aria-label="Next"
          >›</button>
        </div>

        {/* dots */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full border border-[var(--border)]
                ${i===index ? "bg-[var(--primary)]" : "bg-transparent"}`}
              aria-label={`Go to slide ${i+1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
