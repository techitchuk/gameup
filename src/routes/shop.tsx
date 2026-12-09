import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard } from "@/components/product-card";
import { CATEGORIES, productsIn, type CategoryId } from "@/data/catalog";

const CATS = ["all", "topicals", "mushrooms", "superfoods", "apparel", "accessories"] as const;

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>) => {
    const cat = typeof search.cat === "string" ? search.cat : "all";
    return {
      cat: (CATS as readonly string[]).includes(cat) ? (cat as (typeof CATS)[number]) : "all",
    };
  },
  component: ShopPage,
});

function ShopPage() {
  const { cat } = Route.useSearch();
  const [hideOut, setHideOut] = useState(false);
  const meta = CATEGORIES.find((item) => item.id === cat) ?? CATEGORIES[0];
  const list = productsIn(cat).filter((product) => (hideOut ? product.inStock : true));
  const outCount = productsIn(cat).filter((product) => !product.inStock).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="font-display text-sm tracking-widest text-lime uppercase">Catalog</p>
      <h1 className="mt-2 font-display text-6xl leading-none tracking-wide uppercase">{meta.label}</h1>
      <p className="mt-3 max-w-xl text-mist">{meta.line}</p>

      <div className="mt-8 flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
        <nav className="flex gap-2 overflow-x-auto" aria-label="Categories">
          {CATEGORIES.map((item) => (
            <Link
              key={item.id}
              to="/shop"
              search={{ cat: item.id as CategoryId | "all" }}
              className={
                item.id === cat
                  ? "inline-flex h-11 shrink-0 items-center bg-lime px-4 font-display text-lg tracking-wide text-ink uppercase"
                  : "inline-flex h-11 shrink-0 items-center border border-line px-4 font-display text-lg tracking-wide uppercase hover:border-lime"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <label className="inline-flex h-11 items-center gap-2 text-sm text-mist">
          <input
            type="checkbox"
            checked={hideOut}
            onChange={(event) => setHideOut(event.target.checked)}
            className="size-4 accent-lime"
          />
          Hide out of stock{outCount ? ` (${outCount})` : ""}
        </label>
      </div>

      {list.length === 0 ? (
        <p className="py-16 text-mist">Nothing in this cut. Try another category.</p>
      ) : (
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
