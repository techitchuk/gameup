import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
        <div>
          <p className="font-display text-sm tracking-widest text-lime uppercase">Las Vegas · since 2018</p>
          <h1 className="mt-3 font-display text-6xl leading-none tracking-wide text-balance uppercase md:text-7xl">
            Plant-based. Fight tested.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-mist">
            GAME UP Nutrition is a plant-based wellness company founded by UFC fighters Nick and Nate Diaz. The useful stuff comes out of the ground. A safe herbal option exists for most nutrition goals, and for a lot of the aches people reach for a pill to fix.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-mist">
            Formulas use organic inputs and are produced in the USA. The promise on the live site still holds: only stock what the team would actually use.
          </p>
        </div>
        <img
          src="/media/diaz.jpg"
          alt="Nick and Nate Diaz, black and white, with the GAME UP mark"
          className="w-full border border-line object-cover"
        />
      </section>
      <section className="border-y border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-3">
          {[
            { k: "01", t: "Cannabinoids", d: "POWER BALM at 9,200 mg isolate is the product. The freeze gel is the colder cousin, when it’s in stock." },
            { k: "02", t: "Adaptogens", d: "Spagyric mushroom tinctures at 1,000 mg. Cordyceps is the one you can buy today." },
            { k: "03", t: "Superfoods", d: "Raspberry lemonade greens, thirty servings, plus ashwagandha gummies when they return." },
          ].map((item) => (
            <article key={item.k}>
              <p className="font-display text-sm tracking-widest text-lime">{item.k}</p>
              <h2 className="mt-2 font-display text-3xl tracking-wide uppercase">{item.t}</h2>
              <p className="mt-2 text-mist">{item.d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
        <img src="/media/vanessa.webp" alt="Athlete in GAME UP kit holding a tin of POWER BALM" className="w-full object-cover" />
        <div>
          <h2 className="font-display text-5xl leading-none tracking-wide uppercase">Gear that matches the tin.</h2>
          <p className="mt-4 text-mist">
            Tees, the PSD brief collab, and the shaker. Smoking accessories that dropped out of the public catalog were left off this concept on purpose.
          </p>
          <Link to="/shop" search={{ cat: "apparel" }} className="mt-6 inline-flex h-12 items-center bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase">
            Shop apparel
          </Link>
        </div>
      </section>
    </div>
  );
}
