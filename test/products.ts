import type { Product } from '../src/catalog.ts';

export const lantern: Product = {
  id: 'camp-lantern',
  name: 'Camp Lantern',
  priceCents: 2400,
  stock: 3,
  tags: ['camping', 'lighting'],
};

export const lamp: Product = {
  id: 'reading-lamp',
  name: 'Reading Lamp',
  priceCents: 1200,
  stock: 1,
  tags: ['indoor', 'lighting'],
};
