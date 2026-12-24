import { Product } from '../../../shared/products/product.model';

export const LOW_STOCK = 5;

export type StockStatus = 'agotado' | 'bajo' | 'disponible';

export interface InventoryRow extends Product {
  status: StockStatus;
}

export interface SummaryItem {
  label: string;
  value: number;
  isMoney: boolean;
}

export interface Inventory {
  rows: InventoryRow[];
  summary: SummaryItem[];
}

function stockStatus(stock: number): StockStatus {
  if (stock === 0) {
    return 'agotado';
  }
  return stock <= LOW_STOCK ? 'bajo' : 'disponible';
}

export function buildInventory(products: Product[]): Inventory {
  return {
    rows: products.map((product) => ({ ...product, status: stockStatus(product.stock) })),
    summary: [
      { label: 'Productos', value: products.length, isMoney: false },
      {
        label: 'Unidades',
        value: products.reduce((totalUnits, product) => totalUnits + product.stock, 0),
        isMoney: false,
      },
      {
        label: 'Valor del inventario',
        value: products.reduce(
          (totalValue, product) => totalValue + product.price * product.stock,
          0,
        ),
        isMoney: true,
      },
    ],
  };
}
