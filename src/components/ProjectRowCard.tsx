type Row = {
  name: string; subtitle: string; symbol: string; price: string; mcap: string;
};

export default function ProjectRowCard({ r }: { r: Row }) {
  return (
    <div className="card px-5 py-5 flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-[var(--pill)] soft-border grid place-items-center text-sm">•</div>
      <div className="flex-1">
        <div className="text-[16px] font-semibold leading-tight">{r.name}</div>
        <div className="text-[13px] text-muted">{r.subtitle}</div>
      </div>
      <div className="chip">{r.symbol}</div>
      <div className="text-[13px] min-w-[110px] text-right">{r.price}</div>
      <div className="text-[13px] min-w-[120px] text-right">{r.mcap}</div>
    </div>
  );
}

export const sampleRows: Row[] = [
  { name:"Apetron", subtitle:"Play into agile game", symbol:"AXS", price:"$7.99 N", mcap:"$443 M B" },
  { name:"CryptoBlades", subtitle:"Outed appall trafiring krvo", symbol:"—", price:"$0.4 B", mcap:"$0.17 MB" },
  { name:"The Sandbox", subtitle:"Supple online panocs", symbol:"—", price:"$990 B", mcap:"$229 MB" },
];
