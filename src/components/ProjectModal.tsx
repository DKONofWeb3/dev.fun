"use client";
import { Project } from "@/lib/types";

export default function ProjectModal({
  p, onClose
}: { p: Project | null; onClose: () => void; }) {
  if (!p) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
      <div className="card w-[720px] max-w-[95vw] p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-3 chip">Close</button>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[var(--pill)] soft-border grid place-items-center">•</div>
          <div>
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="text-muted">{p.tagline}</p>
          </div>
        </div>
        {p.token && (
          <div className="mt-4 flex gap-2">
            <span className="chip">{p.token.symbol}</span>
            <span className="chip">mcap: {p.token.mcap}</span>
            <span className="chip">vol: {p.token.vol}</span>
          </div>
        )}
        <div className="mt-5 text-sm text-muted">Description / screenshots / links would go here.</div>
      </div>
    </div>
  );
}
