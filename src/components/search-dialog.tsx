import { useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/products";
import { journalQueryOptions, productsQueryOptions } from "@/lib/catalog";

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const { data: products = [] } = useQuery({
    ...productsQueryOptions(),
    enabled: open,
  });
  const { data: posts = [] } = useQuery({
    ...journalQueryOptions(),
    enabled: open,
  });

  useEffect(() => {
    if (!open) setTerm("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const q = term.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!q) return products.slice(0, 4);
    return products
      .filter((p) =>
        [p.name, p.category, p.tagline, p.description, ...p.colors.map((c) => c.name)]
          .join(" ")
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 6);
  }, [products, q]);

  const matchedPosts = useMemo(() => {
    if (!q) return [];
    return posts
      .filter((p) => `${p.title} ${p.excerpt} ${p.tag}`.toLowerCase().includes(q))
      .slice(0, 3);
  }, [posts, q]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60]",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-500",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        className={cn(
          "absolute inset-x-0 top-0 bg-background transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <div className="mx-auto max-w-[1100px] px-5 py-8 md:px-10 md:py-12">
          <div className="flex items-center gap-4 border-b border-border pb-4">
            <Search className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.25} />
            <input
              autoFocus={open}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search pieces, colours, journal…"
              className="w-full bg-transparent font-serif text-2xl outline-none placeholder:text-muted-foreground/60 sm:text-3xl"
            />
            <button type="button" onClick={onClose} aria-label="Close search">
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>

          <div className="max-h-[65vh] overflow-y-auto pt-8">
            <p className="eyebrow text-muted-foreground">
              {q ? "Pieces" : "Popular right now"}
            </p>
            {matchedProducts.length === 0 ? (
              <p className="mt-5 text-sm text-muted-foreground">
                Nothing matches “{term}”.
              </p>
            ) : (
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {matchedProducts.map((p) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate({ to: "/product/$slug", params: { slug: p.slug } });
                      }}
                      className="group flex w-full items-center gap-4 text-left"
                    >
                      <div className="h-20 w-16 shrink-0 overflow-hidden bg-secondary">
                        <img
                          src={p.colors[0]?.image}
                          alt=""
                          aria-hidden
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-serif text-lg">{p.name}</p>
                        <p className="mt-0.5 text-xs tracking-[0.12em] text-muted-foreground">
                          {p.category} · {formatPrice(p.price)}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {matchedPosts.length > 0 && (
              <>
                <p className="eyebrow mt-10 text-muted-foreground">Journal</p>
                <ul className="mt-4 divide-y divide-border">
                  {matchedPosts.map((post) => (
                    <li key={post.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          navigate({
                            to: "/journal/$slug",
                            params: { slug: post.slug },
                          });
                        }}
                        className="w-full py-4 text-left font-serif text-lg"
                      >
                        {post.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
