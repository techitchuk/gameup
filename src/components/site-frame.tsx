import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { CATEGORIES, FREE_SHIPPING_CENTS, SHIPPING_CENTS, getProduct } from "@/data/catalog";
import { lineKey, useCart, type CartLine } from "@/lib/cart-store";
import { money } from "@/lib/money";

const NAV = [
  { label: "Shop", to: "/shop" as const, search: { cat: "all" as const } },
  { label: "Topicals", to: "/shop" as const, search: { cat: "topicals" as const } },
  { label: "Mushrooms", to: "/shop" as const, search: { cat: "mushrooms" as const } },
  { label: "Superfoods", to: "/shop" as const, search: { cat: "superfoods" as const } },
  { label: "Apparel", to: "/shop" as const, search: { cat: "apparel" as const } },
  { label: "About", to: "/about" as const, search: undefined },
];

function subtotalOf(lines: CartLine[]) {
  return lines.reduce((sum, line) => {
    const product = getProduct(line.slug);
    return sum + (product ? product.price * line.qty : 0);
  }, 0);
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const lines = useCart((state) => state.lines);
  const drawer = useCart((state) => state.drawer);
  const setDrawer = useCart((state) => state.setDrawer);
  const setQty = useCart((state) => state.setQty);
  const remove = useCart((state) => state.remove);
  const [menu, setMenu] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void useCart.persist.rehydrate();
    setReady(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu || drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu, drawer]);

  const count = ready ? lines.reduce((sum, line) => sum + line.qty, 0) : 0;
  const subtotal = subtotalOf(lines);
  const shipping = lines.length === 0 ? 0 : subtotal >= FREE_SHIPPING_CENTS ? 0 : SHIPPING_CENTS;

  return (
    <div className="min-h-screen bg-ink text-bone">
      <p className="border-b border-line bg-panel px-4 py-2 text-center text-xs tracking-widest text-mist uppercase">
        Concept for review · demo cart · $4 flat shipping, free over $99
      </p>
      <header className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="shrink-0" aria-label="GAME UP Nutrition home">
            <img src="/media/logo.png" alt="GAME UP Nutrition" className="h-8 w-auto" />
          </Link>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
            {NAV.map((item) =>
              item.search ? (
                <Link
                  key={item.label}
                  to={item.to}
                  search={item.search}
                  className="font-display text-lg tracking-wide text-bone uppercase hover:text-lime"
                >
                  {item.label}
                </Link>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className="font-display text-lg tracking-wide text-bone uppercase hover:text-lime"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-11 items-center gap-2 border border-line px-3 font-display text-lg tracking-wide uppercase hover:border-lime hover:text-lime"
              onClick={() => setDrawer(true)}
              aria-label={`Open cart, ${count} items`}
            >
              <ShoppingBag className="size-4" />
              <span className="tabular-nums">{count}</span>
            </button>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center border border-line lg:hidden"
              onClick={() => setMenu(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {menu ? (
        <div className="fixed inset-0 z-40 bg-ink lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-16 items-center justify-between border-b border-line px-4">
            <img src="/media/logo.png" alt="" className="h-8 w-auto" />
            <button type="button" className="inline-flex size-11 items-center justify-center" onClick={() => setMenu(false)} aria-label="Close menu">
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex flex-col px-4 py-6" aria-label="Mobile">
            {NAV.map((item) =>
              item.search ? (
                <Link
                  key={item.label}
                  to={item.to}
                  search={item.search}
                  onClick={() => setMenu(false)}
                  className="border-b border-line py-4 font-display text-4xl tracking-wide uppercase"
                >
                  {item.label}
                </Link>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMenu(false)}
                  className="border-b border-line py-4 font-display text-4xl tracking-wide uppercase"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        </div>
      ) : null}

      {drawer ? (
        <div className="fixed inset-0 z-40 flex justify-end bg-ink/70" role="presentation" onClick={() => setDrawer(false)}>
          <aside
            className="flex h-full w-full max-w-md flex-col border-l border-line bg-ink"
            role="dialog"
            aria-modal="true"
            aria-label="Cart"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <h2 className="font-display text-2xl tracking-wide uppercase">Cart</h2>
              <button type="button" className="inline-flex size-11 items-center justify-center" onClick={() => setDrawer(false)} aria-label="Close cart">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {lines.length === 0 ? (
                <p className="text-mist">Nothing in the bag yet.</p>
              ) : (
                <ul className="space-y-4">
                  {lines.map((line) => {
                    const product = getProduct(line.slug);
                    if (!product) return null;
                    return (
                      <li key={lineKey(line)} className="flex gap-3 border-b border-line pb-4">
                        <img src={product.colors?.find((color) => color.name === line.color)?.image ?? product.images[0]} alt="" className="size-20 border border-line bg-panel object-contain p-1" />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-lg leading-tight tracking-wide uppercase">{product.name}</p>
                          <p className="text-sm text-mist">
                            {[line.color, line.size].filter(Boolean).join(" · ") || "One size"}
                          </p>
                          <p className="mt-1 tabular-nums">{money(product.price)}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button type="button" className="inline-flex size-9 items-center justify-center border border-line" onClick={() => setQty(line, line.qty - 1)} aria-label="Decrease quantity">
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-6 text-center tabular-nums">{line.qty}</span>
                            <button type="button" className="inline-flex size-9 items-center justify-center border border-line" onClick={() => setQty(line, line.qty + 1)} aria-label="Increase quantity">
                              <Plus className="size-3.5" />
                            </button>
                            <button type="button" className="ml-auto text-sm text-mist underline" onClick={() => remove(line)}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            <div className="border-t border-line p-4">
              <div className="flex justify-between text-sm text-mist">
                <span>Subtotal</span>
                <span className="tabular-nums text-bone">{money(subtotal)}</span>
              </div>
              <div className="mt-1 flex justify-between text-sm text-mist">
                <span>Shipping</span>
                <span className="tabular-nums text-bone">{shipping === 0 ? "Free" : money(shipping)}</span>
              </div>
              <p className="mt-2 text-xs text-mist">
                {subtotal >= FREE_SHIPPING_CENTS
                  ? "You cleared $99. Shipping is on us."
                  : `Add ${money(Math.max(0, FREE_SHIPPING_CENTS - subtotal))} for free shipping.`}
              </p>
              <Link
                to="/cart"
                onClick={() => setDrawer(false)}
                className="mt-4 flex h-12 items-center justify-center bg-lime font-display text-xl tracking-wide text-ink uppercase"
              >
                Review bag
              </Link>
            </div>
          </aside>
        </div>
      ) : null}

      <main>{children}</main>

      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <img src="/media/logo.png" alt="GAME UP Nutrition" className="h-8 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
              Plant-based wellness founded by Nick and Nate Diaz. Cannabinoids, adaptogens, superfoods. Made in the USA.
            </p>
          </div>
          <div>
            <p className="font-display text-lg tracking-widest text-lime uppercase">Shop</p>
            <ul className="mt-3 space-y-2 text-sm">
              {CATEGORIES.filter((category) => category.id !== "all").map((category) => (
                <li key={category.id}>
                  <Link to="/shop" search={{ cat: category.id }} className="text-bone hover:text-lime">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-lg tracking-widest text-lime uppercase">House</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-lime">About</Link></li>
              <li><Link to="/labs" className="hover:text-lime">Lab reports</Link></li>
              <li><Link to="/shipping" className="hover:text-lime">Shipping</Link></li>
              <li><Link to="/wholesale" className="hover:text-lime">Wholesale</Link></li>
              <li>
                <a className="hover:text-lime" href="https://gameupnutrition.com/affiliate-program/" target="_blank" rel="noreferrer">
                  Affiliates
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed text-mist">
            † These statements have not been evaluated by the Food and Drug Administration. Products are not intended to diagnose, treat, cure, or prevent any disease. This is a redesign concept with a demo cart. It does not take payment and it is not the live GAME UP store.
          </p>
        </div>
      </footer>
    </div>
  );
}
