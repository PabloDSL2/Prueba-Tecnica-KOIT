import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { AuthService, SESSION_KEY } from './auth.service';

describe('AuthService', () => {
  let auth: AuthService;

  beforeEach(() => {
    localStorage.removeItem(SESSION_KEY);
    auth = TestBed.inject(AuthService);
  });
  afterAll(() => localStorage.removeItem(SESSION_KEY));

  it('guarda la sesión cifrada al entrar', async () => {
    await firstValueFrom(auth.login({ username: 'admin', password: 'admin123' }));

    expect(localStorage.getItem(SESSION_KEY)).not.toContain('admin');
    expect((await auth.restoreSession())?.username).toBe('admin');
  });

  it('rechaza credenciales incorrectas', async () => {
    await expectAsync(
      firstValueFrom(auth.login({ username: 'admin', password: 'x' })),
    ).toBeRejectedWithError('Usuario o contraseña incorrectos.');
    expect(localStorage.getItem(SESSION_KEY)).toBeNull();
  });

  it('borra una sesión manipulada', async () => {
    localStorage.setItem(SESSION_KEY, 'inventada');

    expect(await auth.restoreSession()).toBeNull();
    expect(localStorage.getItem(SESSION_KEY)).toBeNull();
  });
});
