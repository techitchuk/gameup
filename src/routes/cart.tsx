import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FREE_SHIPPING_CENTS, SHIPPING_CENTS, getProduct } from "@/data/catalog";
import { lineKey, useCart } from "@/lib/cart-store";
import { money } from "@/lib/money";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const lines = useCart((state) => state.lines);
  const setQty = useCart((state) => state.setQty);
  const remove = useCart((state) => state.remove);
  const clear = useCart((state) => state.clear);
  const [step, setStep] = useState<"bag" | "details" | "done">("bag");
  const [orderId, setOrderId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");

  const rows = useMemo(
    () =>
      lines
        .map((line) => ({ line, product: getProduct(line.slug) }))
        .filter((row) => row.product),
    [lines],
  );
  const subtotal = rows.reduce((sum, row) => sum + row.product!.price * row.line.qty, 0);
  const shipping = rows.length === 0 ? 0 : subtotal >= FREE_SHIPPING_CENTS ? 0 : SHIPPING_CENTS;
  const total = subtotal + shipping;

  if (step === "done") {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <p className="font-display text-sm tracking-widest text-lime uppercase">Demo order</p>
        <h1 className="mt-2 font-display text-6xl leading-none uppercase">You’re checked out.</h1>
        <p className="mt-4 text-mist">
          Order <span className="text-bone tabular-nums">{orderId}</span> for {name || "you"} in {city || "your city"}. No card was charged. On the live store this step is WooCommerce.
        </p>
        <Link to="/shop" search={{ cat: "all" }} className="mt-8 inline-flex h-12 items-center bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase">
          Back to the shelf
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-6xl leading-none tracking-wide uppercase">
        {step === "bag" ? "Your bag" : "Demo checkout"}
      </h1>
      {rows.length === 0 ? (
        <div className="py-12">
          <p className="text-mist">The bag is empty.</p>
          <Link to="/shop" search={{ cat: "all" }} className="mt-6 inline-flex h-12 items-center bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase">
            Shop the catalog
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            {step === "bag" ? (
              <ul className="space-y-4">
                {rows.map(({ line, product }) => (
                  <li key={lineKey(line)} className="flex gap-4 border-b border-line pb-4">
                    <img
                      src={product!.colors?.find((color) => color.name === line.color)?.image ?? product!.images[0]}
                      alt=""
                      className="size-24 border border-line bg-panel object-contain p-2"
                    />
                    <div className="min-w-0 flex-1">
                      <Link to="/product/$slug" params={{ slug: product!.slug }} className="font-display text-2xl leading-none tracking-wide uppercase hover:text-lime">
                        {product!.name}
                      </Link>
                      <p className="mt-1 text-sm text-mist">{[line.color, line.size].filter(Boolean).join(" · ") || "Standard"}</p>
                      <div className="mt-3 flex items-center gap-3">
                        <label className="sr-only" htmlFor={`q-${lineKey(line)}`}>Quantity</label>
                        <input
                          id={`q-${lineKey(line)}`}
                          type="number"
                          min={1}
                          max={12}
                          value={line.qty}
                          onChange={(event) => setQty(line, Math.max(1, Math.min(12, Number(event.target.value) || 1)))}
                          className="h-11 w-16 border border-line bg-ink px-2 tabular-nums outline-none focus:border-lime"
                        />
                        <button type="button" className="text-sm text-mist underline" onClick={() => remove(line)}>
                          Remove
                        </button>
                        <p className="ml-auto tabular-nums">{money(product!.price * line.qty)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  const id = `GU-${String(Date.now()).slice(-6)}`;
                  setOrderId(id);
                  clear();
                  setStep("done");
                }}
              >
                <p className="text-sm text-mist">Name, email, and city are enough. This form does not charge anything.</p>
                <Field id="name" label="Name" value={name} onChange={setName} />
                <Field id="email" label="Email" value={email} onChange={setEmail} type="email" />
                <Field id="city" label="City" value={city} onChange={setCity} />
                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" className="h-12 bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase">
                    Place demo order
                  </button>
                  <button type="button" className="h-12 border border-line px-6 font-display text-xl tracking-wide uppercase" onClick={() => setStep("bag")}>
                    Back
                  </button>
                </div>
              </form>
            )}
          </div>
          <aside className="h-fit border border-line bg-panel p-5 lg:col-span-2">
            <h2 className="font-display text-2xl tracking-wide uppercase">Summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-mist">Subtotal</dt>
                <dd className="tabular-nums">{money(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-mist">Shipping</dt>
                <dd className="tabular-nums">{shipping === 0 ? "Free" : money(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 font-display text-2xl">
                <dt>Total</dt>
                <dd className="tabular-nums">{money(total)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-mist">$4 flat. Free at $99. Demo only — no tax, no payment.</p>
            {step === "bag" ? (
              <button
                type="button"
                className="mt-5 flex h-12 w-full items-center justify-center bg-lime font-display text-xl tracking-wide text-ink uppercase"
                onClick={() => setStep("details")}
              >
                Checkout
              </button>
            ) : null}
          </aside>
        </div>
      )}
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-mist">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 h-12 w-full border border-line bg-ink px-3 outline-none focus:border-lime"
      />
    </div>
  );
}
