export type Project = {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  category: "gaming" | "ai" | "utility" | "social" | "money" | "fun";
  token?: { symbol: string; mcap: string; vol: string };
  featured?: boolean;
};
