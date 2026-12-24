export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

/** Un producto antes de que la API le asigne id. */
export type NewProduct = Omit<Product, 'id'>;
