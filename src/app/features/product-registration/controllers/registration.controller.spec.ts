import { TestBed } from '@angular/core/testing';
import { Product } from '../../../shared/products/product.model';
import { ProductApiService } from '../../../shared/products/product-api.service';
import { RegistrationController } from './registration.controller';

describe('RegistrationController', () => {
  let controller: RegistrationController;
  let api: jasmine.SpyObj<ProductApiService>;

  beforeEach(() => {
    api = jasmine.createSpyObj<ProductApiService>('ProductApiService', ['create']);
    TestBed.configureTestingModule({
      providers: [RegistrationController, { provide: ProductApiService, useValue: api }],
    });
    controller = TestBed.inject(RegistrationController);
  });

  it('no guarda un formulario inválido', () => {
    controller.submit(() => fail('no debía llamarse'));

    expect(api.create).not.toHaveBeenCalled();
  });

  it('guarda el producto y ejecuta el callback', (done) => {
    const saved: Product = { id: 5, name: 'Azúcar', category: 'Granos', price: 30, stock: 10 };
    api.create.and.resolveTo(saved);
    controller.form.setValue({ name: ' Azúcar ', category: 'Granos', price: 30, stock: 10 });

    controller.submit((product) => {
      expect(product).toBe(saved);
      expect(api.create).toHaveBeenCalledWith({
        name: 'Azúcar',
        category: 'Granos',
        price: 30,
        stock: 10,
      });
      done();
    });
  });
});
