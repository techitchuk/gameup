import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/shipping")({
  component: ShippingPage,
});

function ShippingPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="font-display text-sm tracking-widest text-lime uppercase">Shipping</p>
      <h1 className="mt-2 font-display text-6xl leading-none tracking-wide uppercase">$4. Free over $99.</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-mist">
        <p>Flat $4 shipping on the live store. Orders of $99 and up ship free. The demo cart uses the same rule and stops before payment.</p>
        <p>
          Returns, wholesale freight, and anything that isn’t that flat rate stay on the current policy. This concept doesn’t rewrite them.
        </p>
        <p>
          <a className="text-lime underline" href="https://gameupnutrition.com/shipping-and-returns/" target="_blank" rel="noreferrer">
            Live shipping and returns
          </a>
        </p>
      </div>
    </article>
  );
}
