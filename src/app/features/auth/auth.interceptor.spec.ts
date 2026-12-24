import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { authInterceptor } from './auth.interceptor';
import { AuthService } from './models/auth.service';

describe('authInterceptor', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
  });

  it('sin sesión no envía la petición y manda a /login', async () => {
    spyOn(TestBed.inject(AuthService), 'restoreSession').and.resolveTo(null);
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);

    await expectAsync(
      firstValueFrom(TestBed.inject(HttpClient).get('/api/products')),
    ).toBeRejected();

    TestBed.inject(HttpTestingController).expectNone('/api/products');
    expect(navigate).toHaveBeenCalledWith(['/login']);
  });
});
