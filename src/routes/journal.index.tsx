import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Reveal } from "@/components/reveal";
import { formatPostDate, journalQueryOptions } from "@/lib/catalog";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "Journal — Notes from the studio | Livssentials" },
      {
        name: "description",
        content:
          "Notes on cloth, proportion and everyday dressing from the Livssentials studio in Accra.",
      },
      { property: "og:title", content: "Journal — Livssentials" },
      {
        property: "og:description",
        content: "Notes on cloth, proportion and everyday dressing, from Accra.",
      },
    ],
  }),
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(journalQueryOptions()),
  component: JournalPage,
});

function JournalPage() {
  const { data: entries } = useSuspenseQuery(journalQueryOptions());
  const [lead, ...rest] = entries;

  return (
    <div className="px-5 pb-28 pt-14 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="eyebrow text-muted-foreground">Journal</p>
          <h1 className="display mt-5 text-6xl sm:text-7xl">Notes</h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            On cloth, proportion and the slow business of getting dressed.
          </p>
        </Reveal>

        {lead ? (
          <Reveal className="mt-16">
            <Link
              to="/journal/$slug"
              params={{ slug: lead.slug }}
              className="group grid items-center gap-8 md:grid-cols-2 md:gap-14"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary/60">
                <img
                  src={lead.image}
                  alt={lead.title}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <p className="eyebrow text-muted-foreground">
                  {lead.tag} · {formatPostDate(lead.published_at)}
                </p>
                <h2 className="display mt-5 text-4xl sm:text-5xl">
                  {lead.title}
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {lead.excerpt}
                </p>
                <span className="eyebrow mt-8 inline-block border-b border-ink pb-1">
                  Read the entry
                </span>
              </div>
            </Link>
          </Reveal>
        ) : null}

        {rest.length > 0 && (
          <div className="mt-24 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((entry) => (
              <Reveal key={entry.slug}>
                <Link
                  to="/journal/$slug"
                  params={{ slug: entry.slug }}
                  className="group block"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-secondary/60">
                    <img
                      src={entry.image}
                      alt={entry.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="eyebrow mt-6 text-muted-foreground">
                    {entry.tag} · {formatPostDate(entry.published_at)}
                  </p>
                  <h3 className="display mt-3 text-3xl">{entry.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {entry.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
