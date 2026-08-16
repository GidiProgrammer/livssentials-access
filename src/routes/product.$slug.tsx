import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Minus, Plus, Truck, RefreshCw } from "lucide-react";
import { Button } from "@/components/lvs-button";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { useSuspenseQuery } from "@tanstack/react-query";
import { formatPrice } from "@/lib/products";
import { productsQueryOptions } from "@/lib/catalog";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ params, context }) => {
    const all = await context.queryClient.ensureQueryData(productsQueryOptions());
    const product = all.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Piece not found — Livssentials" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { product } = loaderData;
    const title = `${product.name} — Livssentials`;
    return {
      meta: [
        { title },
        { name: "description", content: product.tagline },
        { property: "og:title", content: title },
        { property: "og:description", content: product.tagline },
      ],
    };
  },
  notFoundComponent: ProductNotFound,
  component: ProductPage,
});

function ProductNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="display text-5xl">This piece isn't available</h1>
      <Link to="/shop" className="eyebrow mt-6 border-b border-ink pb-1">
        Back to shop
      </Link>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: products } = useSuspenseQuery(productsQueryOptions());
  const product = products.find((p) => p.slug === slug)!;
  const { add } = useCart();
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);

  const color = product.colors[colorIndex] ?? product.colors[0]!;
  const gallery = useMemo(
    () => [color.image, color.model].filter(Boolean) as string[],
    [color],
  );
  const [activeImage, setActiveImage] = useState(0);
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const lowStock = product.inventory <= 20;

  const onAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    setError(false);
    add(product, color.name, size, qty);
  };

  return (
    <div className="pb-28">
      <div className="mx-auto max-w-[1400px] px-5 pt-6 md:px-10">
        <nav className="eyebrow text-muted-foreground">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>
          <span className="px-2">/</span>
          <Link to="/shop" className="hover:text-ink">
            Shop
          </Link>
          <span className="px-2">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto mt-8 grid max-w-[1400px] gap-10 px-5 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        {/* Gallery */}
        <div>
          <div className="aspect-[4/5] overflow-hidden bg-secondary/60">
            <img
              key={gallery[activeImage]}
              src={gallery[Math.min(activeImage, gallery.length - 1)]}
              alt={`${product.name} in ${color.name}`}
              className="h-full w-full object-cover animate-fade-in"
            />
          </div>
          {gallery.length > 1 ? (
            <div className="mt-4 flex gap-3">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "h-24 w-20 overflow-hidden border bg-secondary/60 transition-colors",
                    i === activeImage ? "border-ink" : "border-transparent",
                  )}
                >
                  <img
                    src={src}
                    alt=""
                    aria-hidden
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Detail */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-muted-foreground">{product.category}</p>
          <h1 className="display mt-4 text-5xl sm:text-6xl">{product.name}</h1>
          <p className="mt-4 text-sm tracking-[0.14em]">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Colour */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between">
              <p className="eyebrow text-muted-foreground">Colour</p>
              <p className="text-[11px] tracking-[0.14em]">{color.name}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  onClick={() => {
                    setColorIndex(i);
                    setActiveImage(0);
                  }}
                  className={cn(
                    "h-9 w-9 rounded-full border transition-all duration-300",
                    i === colorIndex
                      ? "border-ink ring-1 ring-ink ring-offset-4 ring-offset-background"
                      : "border-ink/15 hover:border-ink/50",
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between">
              <p className="eyebrow text-muted-foreground">Size</p>
              <span className="text-[11px] text-muted-foreground">
                Size guide
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSize(s);
                    setError(false);
                  }}
                  className={cn(
                    "min-w-12 border px-4 py-2.5 text-[11px] tracking-[0.16em] transition-colors",
                    size === s
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/20 hover:border-ink",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            {error ? (
              <p className="mt-3 text-[11px] tracking-[0.12em] text-destructive">
                Please select a size
              </p>
            ) : null}
          </div>

          {/* Quantity + add */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center justify-between border border-ink/20 px-4 py-3 sm:w-32">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <span className="text-xs tracking-[0.16em]">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
            <Button onClick={onAdd} className="flex-1" size="md">
              Add to bag — {formatPrice(product.price * qty)}
            </Button>
          </div>

          {lowStock ? (
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-accent">
              Low stock — {product.inventory} remaining
            </p>
          ) : null}

          <div className="mt-8 space-y-3 border-t border-border pt-6 text-xs text-muted-foreground">
            <p className="flex items-center gap-3">
              <Truck className="h-4 w-4 shrink-0" strokeWidth={1.25} />
              Delivery across Ghana in 2–4 days
            </p>
            <p className="flex items-center gap-3">
              <RefreshCw className="h-4 w-4 shrink-0" strokeWidth={1.25} />
              Exchanges within 7 days on unworn pieces
            </p>
          </div>

          <div className="mt-8 divide-y divide-border border-y border-border">
            <Accordion title="Details">
              <ul className="space-y-2">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Care">
              <ul className="space-y-2">
                {product.care.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Shipping & returns">
              <p>
                Orders are dispatched from Accra within 24 hours. Delivery is
                complimentary on orders over GHC 500. Pre-loved pieces are final
                sale.
              </p>
            </Accordion>
          </div>
        </div>
      </div>

      <section className="mx-auto mt-28 max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <h2 className="display text-4xl sm:text-5xl">You may also like</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-8">
          {related.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

function Accordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="eyebrow">{title}</span>
        <Plus
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-500",
            open && "rotate-45",
          )}
          strokeWidth={1.5}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden text-xs leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
    </div>
  );
}
