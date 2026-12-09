import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { Stars } from "@/components/stars";
import { CATEGORIES, getProduct, productsIn, reviewsFor } from "@/data/catalog";
import { useCart } from "@/lib/cart-store";
import { money, perGramLabel } from "@/lib/money";

export const Route = createFileRoute("/product/$slug")({
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h1 className="font-display text-5xl uppercase">Not on the shelf</h1>
        <Link to="/shop" search={{ cat: "all" }} className="mt-6 inline-flex font-display text-xl text-lime uppercase">
          Back to the catalog
        </Link>
      </div>
    );
  }

  return <ProductView key={product.slug} slug={product.slug} />;
}

function ProductView({ slug }: { slug: string }) {
  const product = getProduct(slug)!;
  const add = useCart((state) => state.add);
  const [image, setImage] = useState(product.images[0]);
  const [size, setSize] = useState(product.sizes?.[0] ?? "");
  const [color, setColor] = useState(product.colors?.[0]?.name ?? "");
  const [qty, setQty] = useState(1);
  const [need, setNeed] = useState(false);
  const quotes = reviewsFor(product.slug);
  const related = useMemo(
    () =>
      productsIn(product.category)
        .filter((item) => item.slug !== product.slug)
        .slice(0, 3),
    [product.category, product.slug],
  );
  const pack =
    product.slug === "power-balm-9200mg-ultra-strength-cbd-pain-balm"
      ? getProduct("power-balm-9200mg-ultra-strength-cbd-pain-balm-3-pack")
      : null;

  const gallery = product.colors?.length
    ? Array.from(new Set([...product.colors.map((item) => item.image), ...product.images]))
    : product.images;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm text-mist">
        <Link to="/shop" search={{ cat: product.category }} className="hover:text-lime">
          {CATEGORIES.find((item) => item.id === product.category)?.label}
        </Link>
      </p>
      <div className="mt-4 grid gap-10 md:grid-cols-2">
        <div>
          <div className="border border-line bg-panel">
            <img src={image} alt={product.name} className="aspect-square w-full object-contain p-6" />
          </div>
          {gallery.length > 1 ? (
            <div className="mt-3 flex gap-2">
              {gallery.map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImage(src)}
                  className={src === image ? "border border-lime" : "border border-line"}
                  aria-label="Show photo"
                >
                  <img src={src} alt="" className="size-16 object-contain bg-panel p-1" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div>
          <h1 className="font-display text-5xl leading-none tracking-wide text-balance uppercase">{product.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-mist">{product.story}</p>
          <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
            <p className="font-display text-5xl leading-none tabular-nums">{money(product.price)}</p>
            {product.compareAt ? (
              <p className="text-lg text-mist line-through tabular-nums">{money(product.compareAt)}</p>
            ) : null}
            {product.cbdMg ? (
              <p className="font-display text-xl tracking-wide text-lime uppercase">
                {perGramLabel(product.price, product.cbdMg)} / g CBD
              </p>
            ) : null}
          </div>
          {product.rating ? (
            <p className="mt-3 flex items-center gap-2 text-sm text-mist">
              <Stars value={product.rating} />
              <span className="tabular-nums">
                {product.rating.toFixed(2)}
                {product.reviewCount ? ` · ${product.reviewCount} reviews` : ""}
              </span>
            </p>
          ) : null}
          <p className={product.inStock ? "mt-3 text-sm text-lime" : "mt-3 text-sm text-mist"}>
            {product.stockNote ?? (product.inStock ? "In stock" : "Out of stock")}
          </p>

          {product.colors ? (
            <fieldset className="mt-6">
              <legend className="font-display text-lg tracking-widest uppercase">Color · {color}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setColor(item.name);
                      setImage(item.image);
                    }}
                    className={
                      color === item.name
                        ? "h-11 border border-lime bg-lime px-4 font-display text-lg text-ink uppercase"
                        : "h-11 border border-line px-4 font-display text-lg uppercase"
                    }
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          {product.sizes ? (
            <fieldset className="mt-5">
              <legend className="font-display text-lg tracking-widest uppercase">Size</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSize(item)}
                    className={
                      size === item
                        ? "h-11 min-w-11 border border-lime bg-lime px-3 font-display text-lg text-ink"
                        : "h-11 min-w-11 border border-line px-3 font-display text-lg"
                    }
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <label className="sr-only" htmlFor="qty">
              Quantity
            </label>
            <input
              id="qty"
              type="number"
              min={1}
              max={12}
              value={qty}
              onChange={(event) => setQty(Math.max(1, Math.min(12, Number(event.target.value) || 1)))}
              className="h-12 w-20 border border-line bg-ink px-3 tabular-nums outline-none focus:border-lime"
            />
            <button
              type="button"
              disabled={!product.inStock}
              className="h-12 bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase disabled:cursor-not-allowed disabled:opacity-40"
              onClick={() => {
                if ((product.sizes && !size) || (product.colors && !color)) {
                  setNeed(true);
                  return;
                }
                setNeed(false);
                add({
                  slug: product.slug,
                  qty,
                  size: size || undefined,
                  color: color || undefined,
                });
              }}
            >
              {product.inStock ? "Add to cart" : "Out of stock"}
            </button>
          </div>
          {need ? <p className="mt-2 text-sm text-lime">Pick a size and color first.</p> : null}

          {product.facts ? (
            <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
              {product.facts.map((fact) => (
                <div key={fact.label} className="bg-ink p-3">
                  <dt className="text-xs tracking-widest text-mist uppercase">{fact.label}</dt>
                  <dd className="mt-1 font-display text-xl tracking-wide uppercase">{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {product.ingredients ? (
            <p className="mt-6 text-sm leading-relaxed text-mist">
              <span className="text-bone">Ingredients. </span>
              {product.ingredients}
            </p>
          ) : null}
        </div>
      </div>

      {pack ? (
        <aside className="mt-12 flex flex-col gap-4 border border-lime bg-lime-deep p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-sm tracking-widest text-lime uppercase">G Pack</p>
            <p className="mt-1 font-display text-3xl tracking-wide uppercase">Three tins. Save $30.</p>
            <p className="text-sm text-mist">
              {money(pack.price)} instead of {money(pack.compareAt ?? pack.price)} · {perGramLabel(pack.price, pack.cbdMg ?? 27600)} / g
            </p>
          </div>
          <Link
            to="/product/$slug"
            params={{ slug: pack.slug }}
            className="inline-flex h-12 items-center justify-center bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase"
          >
            Take the 3-pack
          </Link>
        </aside>
      ) : null}

      {quotes.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-display text-4xl tracking-wide uppercase">Reviews</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {quotes.map((quote) => (
              <li key={quote.name + quote.when} className="border border-line p-4">
                <Stars value={quote.stars} />
                <p className="mt-3 leading-relaxed">“{quote.text}”</p>
                <p className="mt-3 text-sm text-mist">
                  {quote.name} · {quote.when}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-display text-4xl tracking-wide uppercase">Also in this line</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
