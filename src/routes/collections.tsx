import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { useSuspenseQuery } from "@tanstack/react-query";
import { categories, img } from "@/lib/products";
import { productsQueryOptions } from "@/lib/catalog";
import { ButtonLink } from "@/components/lvs-button";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Livssentials" },
      {
        name: "description",
        content:
          "Explore Livssentials collections: the Ilè woven cotton set and Blanc pre-loved essentials, made in Accra.",
      },
      { property: "og:title", content: "Collections — Livssentials" },
      {
        property: "og:description",
        content:
          "The Ilè woven cotton set and Blanc pre-loved essentials, made in Accra.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions()),
  component: CollectionsPage,
});

const stories = [
  {
    title: "Ilè",
    subtitle: "Volume 01",
    copy: "Named for the Yoruba word for home. A woven cotton set — top, shirt and trouser — cut wide and worn easily. Made to feel lived in from the first day.",
    image: img.ileTopOrange,
    secondary: img.ileTrousersCream,
  },
  {
    title: "Blanc",
    subtitle: "Pre-loved Basics",
    copy: "Hooded sweats and zip-throughs, sourced and inspected piece by piece. Fewer new things, worn longer — the least expensive way into the wardrobe.",
    image: img.modelHoodieSage,
    secondary: img.hoodieTan,
  },
];

function CollectionsPage() {
  const { data: products } = useSuspenseQuery(productsQueryOptions());
  return (
    <div className="pb-28 pt-14">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow text-muted-foreground">Collections</p>
          <h1 className="display mt-5 text-6xl sm:text-7xl">
            Two ways in
          </h1>
        </Reveal>
      </div>

      <div className="mt-20 space-y-28">
        {stories.map((s, i) => (
          <Reveal key={s.title}>
            <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-5 md:grid-cols-2 md:gap-16 md:px-10">
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="aspect-[4/5] overflow-hidden bg-secondary/60">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="eyebrow text-muted-foreground">{s.subtitle}</p>
                <h2 className="display mt-5 text-5xl sm:text-6xl">{s.title}</h2>
                <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {s.copy}
                </p>
                <div className="mt-8 flex items-center gap-6">
                  <ButtonLink to="/shop" variant="outline">
                    Shop the collection
                  </ButtonLink>
                  <div className="hidden h-24 w-20 overflow-hidden bg-secondary sm:block">
                    <img
                      src={s.secondary}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto mt-28 max-w-[1400px] px-5 md:px-10">
        <Reveal className="border-t border-border pt-12">
          <p className="eyebrow text-muted-foreground">Everything else</p>
          <ul className="mt-8 divide-y divide-border">
            {categories.map((c) => (
              <li key={c.name}>
                <Link
                  to="/shop"
                  className="group flex items-center justify-between gap-6 py-6"
                >
                  <div className="min-w-0">
                    <h3 className="display text-3xl sm:text-4xl">{c.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {c.blurb} ·{" "}
                      {products.filter((p) => p.category === c.name).length}{" "}
                      pieces
                    </p>
                  </div>
                  <div className="h-20 w-16 shrink-0 overflow-hidden bg-secondary">
                    <img
                      src={c.image}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
