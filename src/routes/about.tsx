import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/lvs-button";
import { img } from "@/lib/products";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Livssentials" },
      {
        name: "description",
        content:
          "Livssentials is a contemporary fashion label from Accra, Ghana making timeless, minimal everyday essentials in small runs.",
      },
      { property: "og:title", content: "Our Story — Livssentials" },
      {
        property: "og:description",
        content:
          "A contemporary label from Accra making timeless, minimal everyday essentials in small runs.",
      },
    ],
  }),
  component: AboutPage,
});

const principles = [
  {
    n: "01",
    title: "Made in small runs",
    copy: "Nothing is produced in volume. We cut what we can sell and remake what people ask for.",
  },
  {
    n: "02",
    title: "Cloth first",
    copy: "Woven cotton chosen for weight, drape and how it behaves after ten washes rather than how it photographs new.",
  },
  {
    n: "03",
    title: "Worn, then worn again",
    copy: "Our pre-loved category exists so that fewer good garments end their life early.",
  },
];

function AboutPage() {
  return (
    <div className="pb-28">
      <section className="relative">
        <div className="relative h-[62vh] min-h-[420px] w-full overflow-hidden">
          <img
            src={img.modelHoodieTan}
            alt="Livssentials essentials worn in Accra"
            className="h-full w-full object-cover object-[center_25%]"
          />
          <div className="absolute inset-0 bg-ink/35" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-[1400px] px-5 pb-12 md:px-10">
              <p className="eyebrow text-cream/70">Our story</p>
              <h1 className="display mt-5 max-w-2xl text-5xl text-cream sm:text-7xl">
                Where fashion meets lifestyle
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1400px] px-5 md:px-10">
        <Reveal className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <p className="font-serif text-2xl leading-snug sm:text-3xl">
            Livssentials began in Accra with a simple frustration — the clothes
            we reached for every morning were never the ones we owned.
          </p>
          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            <p>
              So we made them. A top that fits the shoulders properly. A trouser
              that moves through a working day in the heat. Cloth that softens
              instead of thinning. Nothing loud, nothing costumed, nothing that
              asks to be explained.
            </p>
            <p>
              Our identity is West African and our reference points are personal
              — a father's shirt collar, the light on Oxford Street at six, the
              particular cream of a compound wall. We don't print any of that on
              a garment. It shows up in proportion and colour instead.
            </p>
            <p>
              Everything is made in limited runs by a small team, priced so it
              can be lived in rather than saved for.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-6 sm:grid-cols-3">
          {[img.ileShirtBrown, img.teesFlatlay, img.modelZipBlue].map(
            (src, i) => (
              <Reveal key={src} delay={i * 100}>
                <div className="aspect-[3/4] overflow-hidden bg-secondary/60">
                  <img
                    src={src}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            ),
          )}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-10 border-t border-border pt-12 sm:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 100}>
              <p className="eyebrow text-accent">{p.n}</p>
              <h3 className="mt-4 font-serif text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.copy}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[1400px] px-5 md:px-10">
        <Reveal className="bg-clay px-6 py-16 text-center text-cream sm:px-16">
          <h2 className="display mx-auto max-w-xl text-4xl sm:text-5xl">
            Built for the everyday, made to last past it
          </h2>
          <div className="mt-8">
            <ButtonLink to="/shop" variant="light">
              Shop the range
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
