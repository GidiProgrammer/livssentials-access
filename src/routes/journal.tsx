import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Reveal } from "@/components/reveal";
import { formatPostDate, journalQueryOptions } from "@/lib/catalog";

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
  component: JournalLayout,
});

function JournalLayout() {
  return <Outlet />;
}
