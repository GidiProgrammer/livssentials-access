import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/lvs-button";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { useSuspenseQuery } from "@tanstack/react-query";
import { categories, img } from "@/lib/products";
import { productsQueryOptions } from "@/lib/catalog";
import heroAsset from "@/assets/hero-wide.png.asset.json";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Livssentials — Where fashion meets lifestyle" },
      {
        name: "description",
        content:
          "Contemporary African essentials from Accra. Woven cotton tops, wide-leg trousers and pre-loved basics, made in small runs.",
      },
      {
        property: "og:title",
        content: "Livssentials — Where fashion meets lifestyle",
      },
      {
        property: "og:description",
        content:
          "Contemporary African essentials from Accra. Woven cotton tops, wide-leg trousers and pre-loved basics.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions()),
  component: Home,
});

function Home() {
  const { data: products } = useSuspenseQuery(productsQueryOptions());
  const featured = products.filter((p) => p.featured).slice(0, 3);
  const arrivals = products.filter((p) => p.newArrival);

  return (
    <>
      {/* Hero */}
      <section className="relative h-svh min-h-[620px] w-full overflow-hidden bg-ink">
        <img
          src={heroAsset.url}
          alt="Model wearing the Ilè shirt and wide-leg trousers in black against a terracotta wall"
          className="h-full w-full object-cover object-[56%_center] sm:object-[54%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/25 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1500px] px-5 md:px-10">
            <Reveal>
              <h1 className="display max-w-2xl text-[3.5rem] uppercase leading-[0.95] tracking-[0.01em] text-cream sm:text-7xl lg:text-[6.5rem]">
                Essentials,
                <br />
                Refined.
              </h1>
              <p className="mt-8 max-w-xs text-sm leading-relaxed text-cream/80">
                Contemporary pieces designed
                <br />
                for everyday living.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-9">
                <ButtonLink
                  to="/shop"
                  variant="light"
                  className="border-cream bg-cream text-ink hover:bg-transparent hover:text-cream"
                >
                  Shop the collection
                </ButtonLink>
                <Link
                  to="/about"
                  className="eyebrow border-b border-cream/60 pb-1.5 text-cream transition-colors hover:border-cream"
                >
                  Explore Livssentials
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="absolute bottom-8 left-5 hidden flex-col gap-3 md:flex md:left-10">
          <span className="text-[10px] uppercase tracking-[0.28em] text-cream/70">
            Scroll to discover
          </span>
          <span className="ml-px block h-14 w-px bg-cream/45" />
        </div>
      </section>


      {/* Marquee statement */}
      <section className="border-b border-border bg-secondary/50 py-4">
        <p className="eyebrow text-center text-muted-foreground">
          Limited runs · Woven cotton · Made in Accra
        </p>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 md:px-10">
        <SectionHeading
          eyebrow="Featured"
          title="The essentials"
          copy="Three pieces that do most of the work — worn alone, worn as a set."
          action={
            <Link
              to="/shop"
              className="eyebrow inline-flex items-center gap-2 border-b border-ink pb-1"
            >
              View all <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          }
        />
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-3 lg:gap-x-8">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial split */}
      <section className="mx-auto mt-28 max-w-[1400px] px-5 md:px-10">
        <Reveal className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <div className="aspect-[4/5] overflow-hidden bg-secondary/60">
            <img
              src={img.ileShirtBrown}
              alt="The Ilè Shirt in deep brown"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-accent">Volume 01</p>
            <h2 className="display mt-5 text-5xl sm:text-6xl">Ilè</h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Named for the Yoruba word for home. A woven cotton set cut wide
              and finished simply — a shirt, a top and a trouser designed to be
              worn together or apart, in heat and out of it.
            </p>
            <div className="mt-9">
              <ButtonLink to="/collections" variant="outline">
                Explore the collection
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Categories */}
      <section className="mx-auto mt-28 max-w-[1400px] px-5 md:px-10">
        <SectionHeading eyebrow="Browse" title="By category" />
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 100}>
              <Link to="/shop" className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-secondary/60">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/15 transition-opacity duration-500 group-hover:bg-ink/30" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="display text-3xl text-cream">{c.name}</h3>
                    <p className="mt-1 text-[11px] tracking-[0.14em] text-cream/70">
                      {c.blurb}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="mx-auto mt-28 max-w-[1400px] px-5 md:px-10">
        <SectionHeading eyebrow="Just in" title="New arrivals" />
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-3 lg:gap-x-8">
          {arrivals.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Brand story */}
      <section className="mt-28">
        <Reveal className="relative overflow-hidden">
          <img
            src={img.teesFlatlay}
            alt="Folded cotton tees in cream, sage and warm grey"
            loading="lazy"
            className="h-[58vh] min-h-[380px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/45" />
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
              <div className="max-w-xl">
                <p className="eyebrow text-cream/60">Our story</p>
                <h2 className="display mt-5 text-4xl text-cream sm:text-6xl">
                  Rooted here, made for now
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/75">
                  We make a small number of things properly — cloth chosen for
                  how it ages, proportions worked out over months, prices set so
                  the pieces get worn.
                </p>
                <div className="mt-9">
                  <ButtonLink to="/about" variant="light">
                    Read our story
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Instagram */}
      <section className="mx-auto mt-28 max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          eyebrow="@livssentials.co"
          title="From the feed"
          align="center"
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            img.modelHoodieTan,
            img.modelZipBlack,
            img.modelHoodieBlueLight,
            img.modelHoodieGrey,
          ].map((src, i) => (
            <Reveal key={src} delay={i * 80}>
              <a
                href="https://www.instagram.com/livssentials.co/"
                target="_blank"
                rel="noreferrer"
                className="block aspect-square overflow-hidden bg-secondary/60"
              >
                <img
                  src={src}
                  alt="Livssentials on Instagram"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
