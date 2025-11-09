"use client";

export default function HeroBanner() {
  return (
    <section
      className="rounded-card soft-border overflow-hidden relative min-h-[180px] md:min-h-[220px] flex items-center"
      aria-label="featured"
    >
      {/* gradient bg */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(0,255,156,0.25),transparent_40%),radial-gradient(120%_120%_at_100%_0%,rgba(155,92,255,0.20),transparent_40%),radial-gradient(120%_120%_at_100%_100%,rgba(0,229,255,0.18),transparent_40%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/10" />

      <div className="relative px-5 py-6 md:px-8 md:py-10 w-full flex items-center justify-between gap-6">
        <div className="max-w-[680px]">
          <div className="text-xs uppercase tracking-widest text-muted">Featured</div>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight">Discover, test and ship Web3 apps faster</h1>
          <p className="text-sm md:text-base text-muted mt-2">
            Curated projects, bounties and experiments — optimized for a smooth mobile experience.
          </p>
          <div className="flex gap-2 mt-4">
            <button className="bg-primary text-black rounded-md px-4 py-2 font-medium">Explore apps</button>
            <button className="rounded-md px-4 py-2 soft-border bg-black/30">Submit your project</button>
          </div>
        </div>
      </div>
    </section>
  );
}
