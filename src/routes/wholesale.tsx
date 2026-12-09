import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/wholesale")({
  component: WholesalePage,
});

function WholesalePage() {
  const [sent, setSent] = useState(false);

  return (
    <article className="mx-auto max-w-xl px-4 py-12">
      <p className="font-display text-sm tracking-widest text-lime uppercase">Accounts</p>
      <h1 className="mt-2 font-display text-6xl leading-none tracking-wide uppercase">Wholesale</h1>
      <p className="mt-4 text-mist">
        Shops and gyms. This form is a demo — it doesn’t email anyone. The live application still lives on the current site.
      </p>
      {sent ? (
        <p className="mt-8 font-display text-3xl tracking-wide uppercase" role="status">
          Application noted. Nothing was sent.
        </p>
      ) : (
        <form
          className="mt-8 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <Label id="biz" label="Business" />
          <Label id="who" label="Your name" />
          <Label id="mail" label="Email" type="email" />
          <Label id="where" label="City" />
          <button type="submit" className="h-12 bg-lime px-6 font-display text-xl tracking-wide text-ink uppercase">
            Send application
          </button>
        </form>
      )}
      <p className="mt-8 text-sm">
        <a className="text-lime underline" href="https://gameupnutrition.com/wholesale-application/" target="_blank" rel="noreferrer">
          Live wholesale form
        </a>
      </p>
    </article>
  );
}

function Label({ id, label, type = "text" }: { id: string; label: string; type?: string }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-mist">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        className="mt-1 h-12 w-full border border-line bg-ink px-3 outline-none focus:border-lime"
      />
    </div>
  );
}
