export default function Hero(){
  return (
    <section className="relative card overflow-hidden min-h-[220px] flex items-center">
      <div className="absolute inset-0
        bg-[radial-gradient(120%_120%_at_0%_0%,rgba(0,255,156,0.25),transparent_40%),radial-gradient(120%_120%_at_100%_0%,rgba(155,92,255,0.20),transparent_40%),radial-gradient(120%_120%_at_100%_100%,rgba(0,229,255,0.18),transparent_40%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/10" />
      <div className="relative px-8 py-10 flex items-center justify-between w-full">
        <div>
          <h1>SKYWEAVER</h1>
          <p className="text-[15px] text-muted mt-2">Play and trade in trading card game</p>
        </div>
      </div>
    </section>
  );
}
