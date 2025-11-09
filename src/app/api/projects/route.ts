import { NextResponse } from "next/server";
import { projects } from "@/lib/data";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");           // "gaming" | ...
  const q = (searchParams.get("q") || "").toLowerCase();   // search query
  const sort = searchParams.get("sort") || "trending";     // "trending" | "new" | "mcap"
  const offset = Number(searchParams.get("offset") || 0);
  const limit = Number(searchParams.get("limit") || 12);

  let data = projects.slice();

  if (category && category !== "all") {
    data = data.filter(p => p.category === category);
  }
  if (q) {
    data = data.filter(p =>
      p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q)
    );
  }

  if (sort === "mcap") {
    // naive sort using mcap string if present
    data.sort((a, b) => (b.token?.mcap || "").localeCompare(a.token?.mcap || ""));
  } else if (sort === "new") {
    data.reverse(); // pretend last items are newest
  } // else "trending" keep as-is

  const slice = data.slice(offset, offset + limit);
  const nextOffset = offset + limit < data.length ? offset + limit : null;

  return NextResponse.json({ data: slice, nextOffset, total: data.length });
}
