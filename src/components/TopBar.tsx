"use client";

export default function TopBar() {
  return (
    <div className="w-full border-b border-[var(--border)] bg-[color:var(--bg)]/92 backdrop-blur-sm z-30">
      <div className="container max-w-[1280px] py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-[var(--pill)] soft-border grid place-items-center">⚙️</div>
          <div className="text-[20px] font-bold">dev.fun</div>
          <a href="#" className="ml-4 text-sm opacity-80 hover:opacity-100">[how it works]</a>
          <a href="#" className="text-sm opacity-80 hover:opacity-100">[bounties]</a>
        </div>

        <div className="flex items-center gap-2">
          <button className="btn-secondary">build app</button>
          <button className="btn-primary">login</button>
        </div>
      </div>
    </div>
  );
}
