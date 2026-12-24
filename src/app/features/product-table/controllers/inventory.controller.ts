import { DestroyRef, Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { ProductApiService } from '../../../shared/products/product-api.service';
import { Inventory, buildInventory } from '../models/inventory.model';

@Injectable()
export class InventoryController {
  private readonly api = inject(ProductApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly columns: string[] = ['name', 'category', 'price', 'stock'];
  inventory: Inventory = { rows: [], summary: [] };
  loading = true;
  error = '';

  init(): void {
    this.api
      .getAll()
      .pipe(map(buildInventory), takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (inventory) => {
          this.inventory = inventory;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.error = 'No se pudo cargar el inventario.';
        },
      });
  }
}
