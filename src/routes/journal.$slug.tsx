import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Reveal } from "@/components/reveal";
import { formatPostDate, journalPostQueryOptions } from "@/lib/catalog";

export const Route = createFileRoute("/journal/$slug")({
  loader: async ({ params, context }) => {
    const post = await context.queryClient.ensureQueryData(
      journalPostQueryOptions(params.slug),
    );
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Entry unavailable — Livssentials" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    const title = `${post.title} — Livssentials Journal`;
    return {
      meta: [
        { title },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="display text-5xl">Entry not found</h1>
      <Link to="/journal" className="eyebrow mt-6 border-b border-ink pb-1">
        Back to journal
      </Link>
    </div>
  ),
  component: JournalEntry,
});

function JournalEntry() {
  const { slug } = Route.useParams();
  const { data: post } = useSuspenseQuery(journalPostQueryOptions(slug));
  if (!post) return null;

  return (
    <article className="px-5 pb-28 pt-14 md:px-10">
      <div className="mx-auto max-w-[760px]">
        <Reveal>
          <p className="eyebrow text-muted-foreground">
            {post.tag} · {formatPostDate(post.published_at)}
          </p>
          <h1 className="display mt-5 text-5xl leading-[1.05] sm:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 font-serif text-xl italic leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </Reveal>
      </div>

      {post.image ? (
        <div className="mx-auto mt-14 max-w-[1100px]">
          <div className="aspect-[16/10] overflow-hidden bg-secondary">
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      ) : null}

      <div className="mx-auto mt-14 max-w-[680px] space-y-6">
        {post.body
          .split("\n")
          .map((p) => p.trim())
          .filter(Boolean)
          .map((paragraph, i) => (
            <p key={i} className="text-[15px] leading-[1.9] text-ink/80">
              {paragraph}
            </p>
          ))}
      </div>

      <div className="mx-auto mt-16 max-w-[680px] border-t border-border pt-8">
        <Link to="/journal" className="eyebrow border-b border-ink pb-1">
          All entries
        </Link>
      </div>
    </article>
  );
}
