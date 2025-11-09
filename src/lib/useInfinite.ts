import { useEffect, useRef, useState } from "react";

export function useInfinite<T>(fetcher: (offset: number) => Promise<{ items: T[]; nextOffset: number | null }>) {
  const [items, setItems] = useState<T[]>([]);
  const [next, setNext] = useState<number | null>(0);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (next === null || loading) return;
    const load = async () => {
      setLoading(true);
      const res = await fetcher(next!);
      setItems(prev => [...prev, ...res.items]);
      setNext(res.nextOffset);
      setLoading(false);
    };
    load();
  }, [next]);

  useEffect(() => {
    if (!sentinelRef.current) return;
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && next !== null && !loading) {
        setNext(prev => prev === 0 ? 0 : prev!); // trigger effect; do nothing else
      }
    }, { rootMargin: "800px 0px" });
    io.observe(sentinelRef.current);
    return () => io.disconnect();
  }, [next, loading]);

  return { items, setItems, setNext, next, loading, sentinelRef };
}
