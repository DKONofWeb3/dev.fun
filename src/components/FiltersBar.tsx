"use client";
import { Category } from "./Sidebar";

export default function FiltersBar({
  active, onTab, sort, onSort, q, onQ
}: {
  active: Category;
  onTab: (c: Category) => void;
  sort: string;
  onSort: (s: string) => void;
  q: string;
  onQ: (v: string) => void;
}) {
  const cats: Category[] = ["Gaming","AI","Utility","Social","Money","Fun"];
  return (
    <div className="card px-3 py-2 flex items-center gap-2">
      <div className="flex gap-2">
        {cats.map(c => (
          <button key={c}
            onClick={() => onTab(c)}
            className={`px-3 py-1 rounded-md ${active===c ? "bg-[rgba(0,255,156,0.15)] border border-[rgba(0,255,156,0.35)]" : "soft-border"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-2">
        <select
          value={sort}
          onChange={e => onSort(e.target.value)}
          className="input text-sm w-[140px]"
        >
          <option value="trending">Trending</option>
          <option value="new">Newest</option>
          <option value="mcap">Market Cap</option>
        </select>
        <div className="input flex items-center gap-2 w-[220px]">
          <svg width="16" height="16" viewBox="0 0 24 24" className="opacity-60"><path fill="currentColor" d="m21 20.29l-3.62-3.62A8.52 8.52 0 1 0 18 19.5l3.64 3.64zM4.5 10.5a6 6 0 1 1 6 6a6 6 0 0 1-6-6"/></svg>
          <input value={q} onChange={e=>onQ(e.target.value)} className="bg-transparent outline-none text-sm w-full" placeholder="Search projects…" />
        </div>
      </div>
    </div>
  );
}
