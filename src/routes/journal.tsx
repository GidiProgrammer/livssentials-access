import { createFileRoute, Outlet } from "@tanstack/react-router";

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
  component: () => <Outlet />,
});
