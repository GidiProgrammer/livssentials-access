import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Category, ColorOption, Product } from "./products";

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  price: number;
  category: string;
  tagline: string;
  description: string;
  details: string[];
  care: string[];
  colors: unknown;
  sizes: string[];
  inventory: number;
  new_arrival: boolean;
  featured: boolean;
  active: boolean;
  sort_order: number;
};

export type JournalPost = {
  id: string;
  slug: string;
  title: string;
  tag: string;
  excerpt: string;
  body: string;
  image: string;
  published: boolean;
  published_at: string;
};

export function mapProduct(row: ProductRow): Product & { id: string; active: boolean } {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    sku: row.sku,
    price: Number(row.price),
    category: row.category as Category,
    tagline: row.tagline,
    description: row.description,
    details: row.details ?? [],
    care: row.care ?? [],
    colors: (Array.isArray(row.colors) ? row.colors : []) as ColorOption[],
    sizes: row.sizes ?? [],
    inventory: row.inventory,
    newArrival: row.new_arrival,
    featured: row.featured,
    active: row.active,
  };
}

export const productsQueryOptions = () =>
  queryOptions({
    queryKey: ["products"],
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("active", true)
        .order("sort_order", { ascending: true });
      if (error) throw new Error(error.message);
      return (data as unknown as ProductRow[]).map(mapProduct);
    },
  });

export const adminProductsQueryOptions = () =>
  queryOptions({
    queryKey: ["admin", "products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw new Error(error.message);
      return (data as unknown as ProductRow[]).map(mapProduct);
    },
  });

export const journalQueryOptions = () =>
  queryOptions({
    queryKey: ["journal"],
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("journal_posts")
        .select("*")
        .eq("published", true)
        .order("published_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data as unknown as JournalPost[];
    },
  });

export const adminJournalQueryOptions = () =>
  queryOptions({
    queryKey: ["admin", "journal"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("journal_posts")
        .select("*")
        .order("published_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data as unknown as JournalPost[];
    },
  });

export const journalPostQueryOptions = (slug: string) =>
  queryOptions({
    queryKey: ["journal", slug],
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("journal_posts")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw new Error(error.message);
      return (data as unknown as JournalPost | null) ?? null;
    },
  });

export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
