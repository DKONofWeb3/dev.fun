type Pill = { name: string; symbol: string; change: string };
const pills: Pill[] = [
  { name:"Axie Infinity", symbol:"AXS", change:"+0.3%" },
  { name:"Ethena",        symbol:"ENA", change:"+0.48%" },
  { name:"Friend.Tech",   symbol:"FRIEND", change:"+0.109%" },
];

export default function HotPills(){
  return (
    <div className="w-full overflow-x-auto no-scrollbar">
      <div className="inline-flex gap-4 min-w-full md:flex md:flex-wrap md:gap-4">
        {pills.map(p=>(
          <div key={p.name} className="card px-4 py-3 flex items-center gap-3 min-h-[76px] min-w-[260px]">
            <div className="w-9 h-9 rounded-full bg-[var(--pill)] soft-border grid place-items-center text-sm">•</div>
            <div className="flex-1">
              <div className="text-[15px] font-semibold leading-tight">{p.name}</div>
              <div className="text-xs text-muted mt-0.5">{p.symbol}</div>
            </div>
            <div className="text-[13px] text-[var(--primary)] font-medium">{p.change}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
