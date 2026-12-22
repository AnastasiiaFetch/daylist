export type Product = {
  id: string;
  name: string;
  priceCents: number;
  stock: number;
  tags: string[];
};

export const inStock = (products: readonly Product[]) =>
  products.filter((product) => product.stock > 0);
