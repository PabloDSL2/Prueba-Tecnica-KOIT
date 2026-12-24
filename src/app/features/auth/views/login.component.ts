import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LoginController } from '../controllers/login.controller';

@Component({
  selector: 'app-login',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [LoginController],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  protected readonly controller = inject(LoginController);
  protected showPassword = false;
}
