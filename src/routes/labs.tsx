import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/data/catalog";

export const Route = createFileRoute("/labs")({
  component: LabsPage,
});

function LabsPage() {
  const tested = products.filter((product) =>
    ["topicals", "mushrooms", "superfoods"].includes(product.category),
  );

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="font-display text-sm tracking-widest text-lime uppercase">Third-party testing</p>
      <h1 className="mt-2 font-display text-6xl leading-none tracking-wide uppercase">Lab reports</h1>
      <p className="mt-5 text-lg leading-relaxed text-mist">
        The live store keeps a lab-report library. This concept doesn’t invent certificates. Open the real page for the PDFs.
      </p>
      <a
        className="mt-6 inline-flex h-12 items-center bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase"
        href="https://gameupnutrition.com/lab-reports/"
        target="_blank"
        rel="noreferrer"
      >
        Open live lab reports
      </a>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {tested.map((product) => (
          <li key={product.slug} className="flex items-center justify-between gap-4 py-3">
            <span>{product.name}</span>
            <span className="shrink-0 text-sm text-mist">{product.inStock ? "On shelf" : "Out of stock"}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
