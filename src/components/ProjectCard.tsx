"use client";
import { motion } from "framer-motion";
import { Project } from "@/lib/types";
import { useLocalStorage } from "@/lib/useLocalStorage";

export default function ProjectCard({ p, onOpen }: { p: Project; onOpen: (p: Project)=>void }) {
  const [favs, setFavs] = useLocalStorage<string[]>("favs", []);
  const fav = favs.includes(p.id);
  const toggleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFavs(fav ? favs.filter(id => id!==p.id) : [...favs, p.id]);
  };

  return (
    <motion.div whileHover={{ y:-3, scale:1.01 }}
      onClick={() => onOpen(p)}
      className="card p-4 cursor-pointer transition">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[var(--pill)] soft-border grid place-items-center">•</div>
        <div className="flex-1">
          <div className="text-[16px] font-semibold">{p.name}</div>
          <div className="text-sm text-muted">{p.tagline}</div>
        </div>
        <button onClick={toggleFav} className="chip">{fav ? "★ Saved" : "☆ Save"}</button>
      </div>
      {p.token && (
        <div className="mt-3 flex gap-2 text-xs">
          <span className="chip">{p.token.symbol}</span>
          <span className="chip">mcap: {p.token.mcap}</span>
          <span className="chip">vol: {p.token.vol}</span>
        </div>
      )}
    </motion.div>
  );
}
