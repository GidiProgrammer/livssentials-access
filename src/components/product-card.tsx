import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const color = product.colors[active] ?? product.colors[0]!;

  return (
    <article className={cn("group", className)}>
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="block overflow-hidden bg-secondary/60"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <img
            src={color.image}
            alt={`${product.name} in ${color.name}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          {color.model ? (
            <img
              src={color.model}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          ) : null}
        </div>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-serif text-lg leading-tight">
            <Link to="/product/$slug" params={{ slug: product.slug }}>
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-xs tracking-[0.12em] text-muted-foreground">
            {formatPrice(product.price)}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 pt-1.5">
          {product.colors.map((c, i) => (
            <button
              key={c.name}
              type="button"
              aria-label={c.name}
              title={c.name}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={cn(
                "h-3 w-3 rounded-full border transition-all duration-300",
                i === active
                  ? "border-ink/60 scale-110"
                  : "border-ink/15 hover:border-ink/40",
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
