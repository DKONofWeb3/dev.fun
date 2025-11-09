// src/components/Sidebar.tsx
const cats = ["Gaming","AI","Utility","Social","Money","Fun"] as const;
export type Category = typeof cats[number];

export default function Sidebar({
  active,
  onSelect,
}: {
  active: Category;
  onSelect: (c: Category) => void;
}) {
  return (
    <aside className="card p-2 w-[220px] self-start">
      {cats.map((c) => {
        const isActive = active === c;
        return (
          <button
            key={c}
            onClick={() => onSelect(c)}
            className={`w-full text-left px-3 py-3 rounded-md transition
              ${isActive
                ? "bg-[rgba(0,255,156,0.10)] border border-[rgba(0,255,156,0.30)]"
                : "hover:bg-black/20 border border-transparent"}`}
          >
            {c}
          </button>
        );
      })}
    </aside>
  );
}
