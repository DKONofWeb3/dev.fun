import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/data";

export default function TrendingRow() {
  return (
    <section>
      <h2 className="text-lg font-semibold mb-2">What’s hot</h2>
      <div className="overflow-x-auto no-scrollbar">
        <div className="grid grid-flow-col auto-cols-[80%] md:auto-cols-[33%] gap-3">
          {projects.slice(0, 8).map(p => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
