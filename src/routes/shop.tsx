import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { useSuspenseQuery } from "@tanstack/react-query";
import { type Category } from "@/lib/products";
import { productsQueryOptions } from "@/lib/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All — Livssentials" },
      {
        name: "description",
        content:
          "Shop woven cotton tops, wide-leg trousers and pre-loved essentials from Livssentials, an Accra-based contemporary fashion label.",
      },
      { property: "og:title", content: "Shop All — Livssentials" },
      {
        property: "og:description",
        content:
          "Woven cotton tops, wide-leg trousers and pre-loved essentials, made for everyday wear.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions()),
  component: ShopPage,
});

const filters: ("All" | Category)[] = ["All", "Tops", "Trousers", "Essentials"];
const sorts = ["Newest", "Price: Low to High", "Price: High to Low"] as const;

function ShopPage() {
  const { data: products } = useSuspenseQuery(productsQueryOptions());
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [sort, setSort] = useState<(typeof sorts)[number]>("Newest");

  const list = useMemo(() => {
    const filtered =
      filter === "All"
        ? [...products]
        : products.filter((p) => p.category === filter);
    if (sort === "Price: Low to High")
      return filtered.sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low")
      return filtered.sort((a, b) => b.price - a.price);
    return filtered.sort(
      (a, b) => Number(!!b.newArrival) - Number(!!a.newArrival),
    );
  }, [filter, sort, products]);

  return (
    <div className="px-5 pb-28 pt-14 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="eyebrow text-muted-foreground">Shop</p>
          <h1 className="display mt-5 text-6xl sm:text-7xl">All Pieces</h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            A small, deliberate range. Each piece is produced in limited runs in
            Accra and made to be worn until it is worn out.
          </p>
        </Reveal>

        <div className="mt-14 flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-7 overflow-x-auto px-1">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "eyebrow shrink-0 border-b py-1 transition-colors",
                  filter === f
                    ? "border-ink text-ink"
                    : "border-transparent text-muted-foreground hover:text-ink",
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 self-start sm:self-auto">
            <span className="eyebrow text-muted-foreground">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="border-0 bg-transparent text-[11px] uppercase tracking-[0.18em] outline-none"
            >
              {sorts.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-3 lg:gap-x-8">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
