import { Project } from "./types";

export const projects: Project[] = [
  {
    id: "buidl",
    name: "buidl",
    tagline: "Build n ship 4 fun haha!",
    logo: "/logos/buidl.png",
    category: "utility",
    token: { symbol: "$BUIDL", mcap: "$781.1K", vol: "$35.7K" },
    featured: true
  },
  {
    id: "who",
    name: "who?",
    tagline: "Find the Impostor!",
    logo: "/logos/who.png",
    category: "gaming",
    token: { symbol: "$WHO", mcap: "$6.8K", vol: "$11.7K" },
    featured: true
  }
];
