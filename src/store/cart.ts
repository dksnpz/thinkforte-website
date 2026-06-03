"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MIN_AREA } from "@/data/products";

export type LineKind = "kit" | "sample";

export interface CartLine {
  /** Unique line key (one per colour for kits, sample-<id> for samples) */
  key: string;
  /** Defaults to "kit" for older persisted lines without a kind */
  kind?: LineKind;
  productId: string;
  productName: string;
  slug: string;
  image: string;
  /** Kit pricing (per square metre) */
  pricePerM2: number;
  /** Configured area in square metres (kits) */
  areaM2: number;
  /** Flat unit price (samples) */
  unitPrice?: number;
  /** Quantity (samples) */
  qty?: number;
}

interface AddPayload {
  productId: string;
  productName: string;
  slug: string;
  image: string;
  pricePerM2: number;
  areaM2: number;
}

interface AddSamplePayload {
  productId: string;
  productName: string;
  slug: string;
  image: string;
  unitPrice: number;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addArea: (payload: AddPayload) => void;
  addSample: (payload: AddSamplePayload) => void;
  setArea: (key: string, areaM2: number) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      addArea: (payload) =>
        set((state) => {
          const key = payload.productId;
          const existing = state.lines.find((l) => l.key === key);
          if (existing) {
            return {
              isOpen: true,
              lines: state.lines.map((l) =>
                l.key === key
                  ? { ...l, areaM2: roundArea(l.areaM2 + payload.areaM2) }
                  : l
              ),
            };
          }
          return {
            isOpen: true,
            lines: [
              ...state.lines,
              { ...payload, key, kind: "kit", areaM2: roundArea(payload.areaM2) },
            ],
          };
        }),
      addSample: (payload) =>
        set((state) => {
          const key = `sample-${payload.productId}`;
          const existing = state.lines.find((l) => l.key === key);
          if (existing) {
            return {
              isOpen: true,
              lines: state.lines.map((l) =>
                l.key === key ? { ...l, qty: (l.qty ?? 0) + 1 } : l
              ),
            };
          }
          return {
            isOpen: true,
            lines: [
              ...state.lines,
              {
                key,
                kind: "sample",
                productId: payload.productId,
                productName: payload.productName,
                slug: payload.slug,
                image: payload.image,
                unitPrice: payload.unitPrice,
                qty: 1,
                pricePerM2: 0,
                areaM2: 0,
              },
            ],
          };
        }),
      setArea: (key, areaM2) =>
        set((state) => ({
          lines: state.lines
            .map((l) =>
              l.key === key ? { ...l, areaM2: roundArea(areaM2) } : l
            )
            .filter((l) => l.kind === "sample" || l.areaM2 >= MIN_AREA),
        })),
      setQty: (key, qty) =>
        set((state) => ({
          lines: state.lines
            .map((l) =>
              l.key === key ? { ...l, qty: Math.max(0, Math.round(qty)) } : l
            )
            .filter((l) => l.kind !== "sample" || (l.qty ?? 0) >= 1),
        })),
      removeItem: (key) =>
        set((state) => ({ lines: state.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "thinkforte-cart",
      partialize: (state) => ({ lines: state.lines }),
      // Never read localStorage during the first client render. We rehydrate
      // manually after mount so the server and client HTML always match.
      skipHydration: true,
    }
  )
);

function roundArea(area: number): number {
  return Math.max(0, Math.round(area * 10) / 10);
}

export function lineTotal(line: CartLine): number {
  if (line.kind === "sample") {
    return Math.round((line.unitPrice ?? 0) * (line.qty ?? 0) * 100) / 100;
  }
  return Math.round(line.pricePerM2 * line.areaM2 * 100) / 100;
}

export function cartCount(lines: CartLine[]): number {
  return lines.length;
}

export function cartArea(lines: CartLine[]): number {
  return Math.round(lines.reduce((n, l) => n + l.areaM2, 0) * 10) / 10;
}

export function cartSubtotal(lines: CartLine[]): number {
  return Math.round(lines.reduce((sum, l) => sum + lineTotal(l), 0) * 100) / 100;
}
