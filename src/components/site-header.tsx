import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import logoAsset from "@/assets/logo.png.asset.json";


const nav = [
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "Our Story" },
  { to: "/journal", label: "Journal" },
] as const;

export function SiteHeader() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-ink py-2.5 text-center text-[10px] uppercase tracking-[0.28em] text-cream/80">
        Complimentary delivery in Accra on orders over GHC 500
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-colors duration-500",
          scrolled
            ? "border-border bg-background/92 backdrop-blur-md"
            : "border-transparent bg-background",
        )}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-4 md:px-10">
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="eyebrow text-muted-foreground transition-colors hover:text-ink"
                activeProps={{ className: "eyebrow text-ink" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            className="justify-self-start md:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.25} />
          </button>

          <Link to="/" className="justify-self-center" aria-label="Livssentials home">
            <img
              src={logoAsset.url}
              alt="Livssentials.co — where fashion meets lifestyle"
              className="h-7 w-auto sm:h-8"
            />
          </Link>


          <div className="flex items-center justify-end gap-6">
            <span className="hidden text-[10px] uppercase tracking-[0.22em] text-muted-foreground lg:inline">
              GHC
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative flex items-center gap-2 text-ink"
              aria-label="Open bag"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.25} />
              <span className="text-[11px] tracking-[0.18em]">
                ({count})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          menu ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!menu}
      >
        <div
          onClick={() => setMenu(false)}
          className={cn(
            "absolute inset-0 bg-ink/40 transition-opacity duration-500",
            menu ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 flex w-[82%] max-w-sm flex-col bg-background px-7 py-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            menu ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-lg uppercase tracking-[0.18em]">
              Menu
            </span>
            <button type="button" onClick={() => setMenu(false)} aria-label="Close menu">
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>
          <nav className="mt-12 flex flex-col gap-7">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="display text-4xl"
                onClick={() => setMenu(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="mt-auto text-xs leading-relaxed text-muted-foreground">
            Where fashion meets lifestyle.
            <br />
            Accra, Ghana.
          </p>
        </div>
      </div>
    </>
  );
}
