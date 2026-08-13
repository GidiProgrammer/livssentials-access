import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { Button, ButtonLink } from "@/components/lvs-button";

const FREE_SHIPPING = 500;

export function CartDrawer() {
  const { lines, open, setOpen, subtotal, remove, updateQuantity, count } =
    useCart();

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  return (
    <div
      className={cn("fixed inset-0 z-50", open ? "" : "pointer-events-none")}
      aria-hidden={!open}
    >
      <div
        onClick={() => setOpen(false)}
        className={cn(
          "absolute inset-0 bg-ink/40 transition-opacity duration-500",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <aside
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-background transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="eyebrow">Your bag ({count})</h2>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close bag">
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
            <p className="font-serif text-2xl">Your bag is empty</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Everyday pieces, made in small runs in Accra.
            </p>
            <ButtonLink to="/shop" variant="outline" onClick={() => setOpen(false)}>
              Start shopping
            </ButtonLink>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-6 py-4">
              <p className="text-[11px] tracking-[0.12em] text-muted-foreground">
                {remaining > 0
                  ? `${formatPrice(remaining)} away from free delivery`
                  : "You've unlocked free delivery"}
              </p>
              <div className="mt-3 h-px w-full bg-border">
                <div
                  className="h-px bg-accent transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-4 py-5">
                  <Link
                    to="/product/$slug"
                    params={{ slug: line.slug }}
                    onClick={() => setOpen(false)}
                    className="h-28 w-22 shrink-0 overflow-hidden bg-secondary/60"
                  >
                    <img
                      src={line.image}
                      alt={line.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-serif text-lg leading-tight">
                          {line.name}
                        </p>
                        <p className="mt-1 text-[11px] tracking-[0.12em] text-muted-foreground">
                          {line.color} · {line.size}
                        </p>
                      </div>
                      <p className="shrink-0 text-[11px] tracking-[0.12em]">
                        {formatPrice(line.price * line.quantity)}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div className="flex items-center gap-4 border border-ink/15 px-3 py-1.5">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(line.id, line.quantity - 1)
                          }
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <span className="text-[11px]">{line.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(line.id, line.quantity + 1)
                          }
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground underline-offset-4 hover:text-ink hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-border px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-muted-foreground">Subtotal</span>
                <span className="font-serif text-2xl">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                Taxes and delivery calculated at checkout.
              </p>
              <Button className="mt-5 w-full">Proceed to checkout</Button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-4 w-full text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-ink"
              >
                Continue shopping
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
