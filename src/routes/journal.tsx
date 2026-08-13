import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { img } from "@/lib/products";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Livssentials" },
      {
        name: "description",
        content:
          "Notes on cloth, proportion and everyday dressing from the Livssentials studio in Accra.",
      },
      { property: "og:title", content: "Journal — Livssentials" },
      {
        property: "og:description",
        content:
          "Notes on cloth, proportion and everyday dressing from the Livssentials studio in Accra.",
      },
    ],
  }),
  component: JournalPage,
});

const entries = [
  {
    title: "On the weight of cotton",
    date: "March 2025",
    tag: "Cloth",
    excerpt:
      "Why we settled on a 160gsm woven rather than the heavier cloth everyone expects from a shirt.",
    image: img.ileShirtBrown,
  },
  {
    title: "Cutting the Ilè trouser",
    date: "February 2025",
    tag: "Studio",
    excerpt:
      "Four fittings, three rise adjustments and one long argument about the length of the crop.",
    image: img.ileTrousersCream,
  },
  {
    title: "The case for pre-loved",
    date: "January 2025",
    tag: "Notes",
    excerpt:
      "A hooded sweat that has already been worn for two years is not a compromise. It is proof.",
    image: img.modelHoodieGrey,
  },
];

function JournalPage() {
  const [lead, ...rest] = entries;

  return (
    <div className="px-5 pb-28 pt-14 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="eyebrow text-muted-foreground">Journal</p>
          <h1 className="display mt-5 text-6xl sm:text-7xl">Notes</h1>
        </Reveal>

        {lead ? (
          <Reveal className="mt-16 grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className="aspect-[4/3] overflow-hidden bg-secondary/60">
              <img
                src={lead.image}
                alt={lead.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="eyebrow text-accent">
                {lead.tag} · {lead.date}
              </p>
              <h2 className="display mt-5 text-4xl sm:text-5xl">
                {lead.title}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                {lead.excerpt}
              </p>
              <p className="eyebrow mt-8 border-b border-ink pb-1 inline-block">
                Read the note
              </p>
            </div>
          </Reveal>
        ) : null}

        <div className="mt-24 grid gap-12 sm:grid-cols-2">
          {rest.map((e, i) => (
            <Reveal key={e.title} delay={i * 100}>
              <article className="group">
                <div className="aspect-[4/3] overflow-hidden bg-secondary/60">
                  <img
                    src={e.image}
                    alt={e.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                  />
                </div>
                <p className="eyebrow mt-5 text-muted-foreground">
                  {e.tag} · {e.date}
                </p>
                <h3 className="mt-3 font-serif text-2xl">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {e.excerpt}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
