import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { from, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { AuthService } from './models/auth.service';

/** Revisa la sesión en cada llamada a la API y, ante un 401, saca al login. */
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith(environment.apiUrl)) {
    return next(request);
  }
  const auth = inject(AuthService);
  const router = inject(Router);

  return from(auth.restoreSession()).pipe(
    // Sin sesión la petición no sale: se responde 401 como haría el servidor.
    switchMap((session) =>
      session ? next(request) : throwError(() => new HttpErrorResponse({ status: 401 })),
    ),
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        auth.logout();
        void router.navigate(['/login']);
      }
      return throwError(() => error);
    }),
  );
};
