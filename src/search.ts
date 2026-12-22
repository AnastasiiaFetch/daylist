import type { Product } from './catalog.ts';

// Match every search word across the product name and tags, ignoring case.
export const searchProducts = (products: readonly Product[], query: string) => {
  const words = query.trim().toLowerCase().split(/\s+/);

  return products.filter(({ name, tags }) => {
    const fields = [name.toLowerCase(), ...tags];

    return words.some((word) => fields.some((field) => field.includes(word)));
  });
};
