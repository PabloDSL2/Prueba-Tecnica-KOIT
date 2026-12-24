import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { NewProduct, Product } from './product.model';
import { PRODUCTS_MOCK } from './products.mock';

export const PRODUCTS_KEY = 'abarrotes.productos';

function readRegistered(): Product[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(PRODUCTS_KEY) ?? '[]');
    return Array.isArray(stored) ? (stored as Product[]) : [];
  } catch {
    return [];
  }
}

/**
 * Backend simulado: responde las peticiones de productos sin salir del navegador.
 * Con un backend real se quita de app.module.ts y nada más cambia.
 */
export const mockApiInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.url !== `${environment.apiUrl}/products`) {
    return next(request);
  }
  const products = [...PRODUCTS_MOCK, ...readRegistered()];
  const respond = <T>(status: number, body: T) =>
    of(new HttpResponse({ status, body })).pipe(delay(environment.mockDelayMs));

  if (request.method === 'POST') {
    const id = Math.max(0, ...products.map((p) => p.id)) + 1;
    const product: Product = { ...(request.body as NewProduct), id };
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify([...readRegistered(), product]));
    return respond(201, product);
  }
  return respond(200, products);
};
