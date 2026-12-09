export function money(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

/** Dollars per gram of CBD. */
export function perGram(cents: number, mg: number) {
  return cents / 100 / (mg / 1000);
}

export function perGramLabel(cents: number, mg: number) {
  return `$${perGram(cents, mg).toFixed(2)}`;
}
