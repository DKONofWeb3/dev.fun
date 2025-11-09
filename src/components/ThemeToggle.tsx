"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (light) html.classList.add("theme-light");
    else html.classList.remove("theme-light");
  }, [light]);

  return (
    <button
      onClick={() => setLight(v => !v)}
      title="Toggle theme"
      className="card w-9 h-9 grid place-items-center hover:shadow-glow transition"
      aria-label="Toggle light/dark"
    >
      {/* simple dot icon swap */}
      <div className="w-3.5 h-3.5 rounded-full"
           style={{ background: light ? "var(--secondary)" : "var(--primary)" }} />
    </button>
  );
}
