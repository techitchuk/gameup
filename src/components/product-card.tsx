import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/catalog";
import { money, perGramLabel } from "@/lib/money";
import { Stars } from "@/components/stars";

export function ProductCard({ product }: { product: Product }) {
  const save =
    product.compareAt && product.compareAt > product.price
      ? product.compareAt - product.price
      : 0;

  return (
    <Link
      to="/product/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden border border-line bg-panel">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-contain p-6 transition duration-200 group-hover:scale-105"
        />
        {!product.inStock ? (
          <span className="absolute top-3 left-3 bg-ink px-2 py-1 font-display text-xs tracking-widest text-mist uppercase">
            Out of stock
          </span>
        ) : save > 0 ? (
          <span className="absolute top-3 left-3 bg-lime px-2 py-1 font-display text-xs tracking-widest text-ink uppercase">
            Save {money(save)}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <h3 className="font-display text-xl leading-none tracking-wide text-bone uppercase">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-mist">{product.blurb}</p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="tabular-nums">
            <span className="text-bone">{money(product.price)}</span>
            {product.compareAt ? (
              <span className="ml-2 text-sm text-mist line-through">
                {money(product.compareAt)}
              </span>
            ) : null}
          </p>
          {product.cbdMg ? (
            <p className="font-display text-sm tracking-wide text-lime uppercase">
              {perGramLabel(product.price, product.cbdMg)} / g
            </p>
          ) : null}
        </div>
        {product.rating ? (
          <p className="mt-2 flex items-center gap-2 text-xs text-mist">
            <Stars value={product.rating} />
            <span className="tabular-nums">
              {product.rating.toFixed(2)}
              {product.reviewCount ? ` · ${product.reviewCount}` : ""}
            </span>
          </p>
        ) : null}
      </div>
    </Link>
  );
}
