import { NewProduct } from '../../../shared/products/product.model';

export const CATEGORIES: string[] = ['Granos', 'Lácteos', 'Enlatados', 'Bebidas', 'Limpieza'];

export interface RegistrationForm {
  name: string;
  category: string;
  price: number | null;
  stock: number | null;
}

/** Convierte un formulario ya validado en el producto que se envía a la API. */
export function toNewProduct(form: RegistrationForm): NewProduct {
  return {
    name: form.name.trim(),
    category: form.category,
    price: Math.round(Number(form.price) * 100) / 100,
    stock: Number(form.stock),
  };
}
