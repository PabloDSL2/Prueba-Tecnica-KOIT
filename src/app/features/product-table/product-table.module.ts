import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { InventoryComponent } from './views/inventory.component';

@NgModule({
  declarations: [InventoryComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: InventoryComponent }])],
})
export class ProductTableModule {}
