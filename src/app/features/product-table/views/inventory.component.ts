import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { InventoryController } from '../controllers/inventory.controller';

@Component({
  selector: 'app-inventory',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [InventoryController],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.css',
})
export class InventoryComponent implements OnInit {
  protected readonly controller = inject(InventoryController);

  ngOnInit(): void {
    this.controller.init();
  }
}
