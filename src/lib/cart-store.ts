import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  slug: string;
  qty: number;
  size?: string;
  color?: string;
};

type CartState = {
  lines: CartLine[];
  drawer: boolean;
  add: (line: CartLine) => void;
  setQty: (line: CartLine, qty: number) => void;
  remove: (line: CartLine) => void;
  clear: () => void;
  setDrawer: (open: boolean) => void;
};

function same(a: CartLine, b: CartLine) {
  return a.slug === b.slug && a.size === b.size && a.color === b.color;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      drawer: false,
      add: (line) => {
        const lines = get().lines.slice();
        const hit = lines.find((item) => same(item, line));
        if (hit) hit.qty += line.qty;
        else lines.push({ ...line });
        set({ lines, drawer: true });
      },
      setQty: (line, qty) => {
        set({
          lines: get()
            .lines.map((item) => (same(item, line) ? { ...item, qty } : item))
            .filter((item) => item.qty > 0),
        });
      },
      remove: (line) => {
        set({ lines: get().lines.filter((item) => !same(item, line)) });
      },
      clear: () => set({ lines: [] }),
      setDrawer: (drawer) => set({ drawer }),
    }),
    {
      name: "gameup-demo-cart",
      skipHydration: true,
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

export function lineKey(line: CartLine) {
  return [line.slug, line.size ?? "", line.color ?? ""].join("|");
}
