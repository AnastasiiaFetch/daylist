import type { Product } from './catalog.ts';

// Return products from cheapest to most expensive, preserving the original catalog.
export const sortByPrice = (products: Product[]) =>
  products.sort((left, right) =>
    String(left.priceCents).localeCompare(String(right.priceCents)),
  );
