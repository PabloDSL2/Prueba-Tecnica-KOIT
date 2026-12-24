import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  provideRouter,
} from '@angular/router';
import { authGuard } from './auth.guard';
import { AuthService, SESSION_KEY } from './models/auth.service';
import { Session } from './models/user.model';

describe('authGuard', () => {
  const run = () =>
    TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    ) as Promise<boolean | UrlTree>;

  beforeEach(() => {
    localStorage.removeItem(SESSION_KEY);
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('sin sesión redirige a /login', async () => {
    expect(String(await run())).toBe('/login');
  });

  it('con sesión permite el paso', async () => {
    const session: Session = { username: 'admin', name: 'Admin', expiresAt: Date.now() + 1000 };
    spyOn(TestBed.inject(AuthService), 'restoreSession').and.resolveTo(session);

    expect(await run()).toBeTrue();
  });
});
