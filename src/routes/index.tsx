import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Recycle, Snowflake, Truck } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Stars } from "@/components/stars";
import { knockout, products, productsIn, reviewsFor } from "@/data/catalog";
import { useCart } from "@/lib/cart-store";
import { money, perGramLabel } from "@/lib/money";

export const Route = createFileRoute("/")({
  component: Home,
});

const balm = products[0];

function Home() {
  const add = useCart((state) => state.add);
  const quotes = reviewsFor(balm.slug).slice(0, 3);
  const shelf = productsIn("all").filter((product) => product.featured && product.inStock);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="font-display text-sm tracking-widest text-lime uppercase">Makers of POWER BALM</p>
          <h1 className="mt-3 font-display text-7xl leading-none tracking-wide text-balance text-bone uppercase md:text-8xl">
            9,200 mg.
            <span className="block text-lime">One tin.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-mist">
            Ultra-strength CBD isolate balm with a menthol cool-down. Built for sore muscles, stiff joints, and the day after training. Made in the USA.
          </p>
          <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
            <p className="font-display text-5xl leading-none tabular-nums">{money(balm.price)}</p>
            <p className="pb-1 font-display text-xl tracking-wide text-lime uppercase">
              {perGramLabel(balm.price, balm.cbdMg ?? 9200)} per gram of CBD
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-mist">
            <Stars value={4.83} />
            <span className="tabular-nums">4.83 from 386 reviews</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex h-12 items-center bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase"
              onClick={() => add({ slug: balm.slug, qty: 1 })}
            >
              Add the tin
            </button>
            <Link
              to="/product/$slug"
              params={{ slug: balm.slug }}
              className="inline-flex h-12 items-center border border-line px-6 font-display text-xl tracking-wide uppercase hover:border-lime"
            >
              See the formula
            </Link>
          </div>
        </div>
        <div className="border border-line bg-panel">
          <img
            src="/media/power-balm.jpg"
            alt="Black tin of GAME UP POWER BALM, 9,200 mg CBD"
            className="aspect-square w-full object-contain p-8"
          />
          <p className="border-t border-line bg-ink px-4 py-3 text-center font-display text-xl tracking-wide text-bone uppercase">
            Hockey-puck tin · 80 g · recyclable
          </p>
        </div>
      </section>

      <section className="border-y border-line">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {[
            { icon: Snowflake, label: "Mentholated", line: "Cooling, not greasy" },
            { icon: Leaf, label: "Isolate", line: "9,200 mg hemp CBD" },
            { icon: Recycle, label: "Metal tin", line: "Not another plastic tub" },
            { icon: Truck, label: "$4 shipping", line: "Free over $99" },
          ].map((item) => (
            <li key={item.label} className="flex gap-3 border-line px-4 py-5 md:border-l md:first:border-l-0">
              <item.icon className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden />
              <div>
                <p className="font-display text-xl tracking-wide uppercase">{item.label}</p>
                <p className="text-sm text-mist">{item.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="font-display text-sm tracking-widest text-lime uppercase">The knockout</p>
        <h2 className="mt-2 max-w-xl font-display text-5xl leading-none tracking-wide text-balance uppercase">
          Ten times the CBD. A fraction of the price per gram.
        </h2>
        <p className="mt-4 max-w-2xl text-mist">
          Same shelf. Different dose. Bars show dollars per gram of CBD — shorter is the better buy. Figures are the ones published on the current site.
        </p>
        <ul className="mt-8 space-y-3">
          {knockout.map((row) => (
            <li
              key={row.brand}
              className={
                row.ours
                  ? "border border-lime bg-lime-deep p-4"
                  : "border border-line bg-panel p-4"
              }
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-2xl tracking-wide uppercase">
                  {row.brand}
                  <span className="ml-2 text-base text-mist">{row.product}</span>
                </p>
                <p className="font-display text-2xl tabular-nums text-lime">${row.per.toFixed(2)} / g</p>
              </div>
              <p className="mt-1 text-sm text-mist">
                {row.mg} · {row.size} · {row.price}
              </p>
              <div className="mt-3 h-2 bg-ink">
                <div
                  className={row.ours ? "h-2 bg-lime" : "h-2 bg-mist"}
                  style={{ width: `${Math.max(6, row.per)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-panel">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <img
            src="/media/nate.jpg"
            alt="Nate Diaz drinking from a GAME UP shaker"
            className="aspect-square w-full object-cover"
          />
          <div>
            <p className="font-display text-sm tracking-widest text-lime uppercase">The toughest critic</p>
            <h2 className="mt-2 font-display text-5xl leading-none tracking-wide text-balance uppercase">
              Used daily by Nate Diaz.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-mist">
              GAME UP is the plant-based line Nick and Nate Diaz put their name on. If it doesn’t hold up in a fight camp, it doesn’t ship. POWER BALM is the product the catalog is built around.
            </p>
            <Link to="/about" className="mt-6 inline-flex font-display text-xl tracking-wide text-lime uppercase">
              The story
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-5xl leading-none tracking-wide uppercase">From the reviews</h2>
          <Link
            to="/product/$slug"
            params={{ slug: balm.slug }}
            className="font-display text-lg tracking-wide text-lime uppercase"
          >
            All 386
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {quotes.map((quote) => (
            <li key={quote.name} className="border border-line bg-panel p-5">
              <Stars value={quote.stars} />
              <p className="mt-3 text-lg leading-relaxed text-pretty">“{quote.text}”</p>
              <p className="mt-4 text-sm text-mist">
                {quote.name} · {quote.when}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-sm tracking-widest text-lime uppercase">In stock now</p>
              <h2 className="mt-2 font-display text-5xl leading-none tracking-wide uppercase">The working shelf</h2>
            </div>
            <Link to="/shop" search={{ cat: "all" }} className="font-display text-lg tracking-wide text-lime uppercase">
              Full catalog
            </Link>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {shelf.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <EmailCapture />
    </div>
  );
}

function EmailCapture() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);

  return (
    <section className="border-t border-line bg-lime-deep">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-display text-sm tracking-widest text-lime uppercase">One list. Not three popups.</p>
          <h2 className="mt-2 font-display text-5xl leading-none tracking-wide text-balance uppercase">
            20% off the first order.
          </h2>
          <p className="mt-3 text-mist">
            On the live store this emails a code. Here it only proves the capture — nothing is sent.
          </p>
        </div>
        {done ? (
          <p className="font-display text-3xl tracking-wide uppercase" role="status">
            You’re on the list.
          </p>
        ) : (
          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              if (!email.includes("@")) {
                setError(true);
                return;
              }
              window.localStorage.setItem("gameup-list", email);
              setDone(true);
            }}
          >
            <label className="sr-only" htmlFor="list-email">
              Email
            </label>
            <input
              id="list-email"
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError(false);
              }}
              placeholder="Email"
              className="h-12 flex-1 border border-line bg-ink px-4 text-bone outline-none placeholder:text-mist focus:border-lime"
            />
            <button type="submit" className="h-12 bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase">
              Sign me up
            </button>
            {error ? <p className="text-sm text-bone sm:hidden">Use a real email address.</p> : null}
          </form>
        )}
      </div>
    </section>
  );
}
