import { ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, SESSION_KEY } from './features/auth/models/auth.service';

@Component({
  selector: 'app-root',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly session$ = this.auth.session$;

  /** Si la sesión se borra o cambia desde otra pestaña, se revisa al momento. */
  @HostListener('window:storage', ['$event'])
  protected onStorage(event: StorageEvent): void {
    if (event.key === SESSION_KEY || event.key === null) {
      void this.auth.restoreSession().then((session) => {
        if (!session) {
          void this.router.navigate(['/login']);
        }
      });
    }
  }

  protected logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
