import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormGroupDirective } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RegistrationController } from '../controllers/registration.controller';

@Component({
  selector: 'app-registration',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [RegistrationController],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css',
})
export class RegistrationComponent {
  protected readonly controller = inject(RegistrationController);
  private readonly snackBar = inject(MatSnackBar);

  protected onSubmit(formDirective: FormGroupDirective): void {
    this.controller.submit((product) => {
      // resetForm limpia también el estado "enviado" para que no salgan errores.
      formDirective.resetForm();
      this.snackBar.open(`"${product.name}" se dio de alta.`, 'Cerrar', { duration: 3000 });
    });
  }
}
