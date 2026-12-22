import type { Product } from './catalog.ts';

export type CartLine = {
  product: Product;
  quantity: number;
};

export const subtotalCents = (lines: readonly CartLine[]) =>
  lines.reduce((total, { product }) => total + product.priceCents, 0);
