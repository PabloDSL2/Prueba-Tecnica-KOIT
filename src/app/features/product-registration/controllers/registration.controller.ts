import { Injectable, inject } from '@angular/core';
import { FormControl, NonNullableFormBuilder, Validators } from '@angular/forms';
import { Product } from '../../../shared/products/product.model';
import { ProductApiService } from '../../../shared/products/product-api.service';
import { CATEGORIES, toNewProduct } from '../models/registration.model';

@Injectable()
export class RegistrationController {
  private readonly api = inject(ProductApiService);

  readonly categories = CATEGORIES;
  readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(60)]],
    category: ['', Validators.required],
    price: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    stock: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.pattern(/^\d+$/),
    ]),
  });
  saving = false;
  error = '';

  /** onSaved es un callback: la vista decide qué hacer cuando termina el alta. */
  submit(onSaved: (product: Product) => void): void {
    if (this.form.invalid || this.saving) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.error = '';

    this.api
      .create(toNewProduct(this.form.getRawValue()))
      .then(onSaved)
      .catch(() => (this.error = 'No se pudo guardar el producto.'))
      .finally(() => (this.saving = false));
  }
}
