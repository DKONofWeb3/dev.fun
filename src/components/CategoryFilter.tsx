"use client";
import { useState } from "react";
const cats = ["all", "gaming", "ai", "utility", "social", "money", "fun"] as const;
type Cat = typeof cats[number];

export default function CategoryFilter({ onChange }: { onChange: (c: Cat) => void }) {
  const [active, setActive] = useState<Cat>("all");
  return (
    <div className="flex md:flex-col gap-2">
      {cats.map(c => (
        <button
          key={c}
          onClick={() => { setActive(c); onChange(c); }}
          className={`px-3 py-2 rounded-md soft-border text-sm capitalize
            ${active === c ? "bg-primary text-black" : "bg-card hover:glow"}`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
