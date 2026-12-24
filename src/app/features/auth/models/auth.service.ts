import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, from, of, throwError } from 'rxjs';
import { delay, map, switchMap } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { EncryptionService } from '../../../shared/crypto/encryption.service';
import { Credentials, Session, User } from './user.model';
import { USERS_MOCK } from './users.mock';

export const SESSION_KEY = 'abarrotes.sesion';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly encryption = inject(EncryptionService);
  private readonly session = new BehaviorSubject<Session | null>(null);

  readonly session$: Observable<Session | null> = this.session.asObservable();

  login({ username, password }: Credentials): Observable<Session> {
    return of(USERS_MOCK).pipe(
      delay(environment.mockDelayMs),
      map((users) => users.find((u) => u.username === username.trim() && u.password === password)),
      switchMap((user) =>
        user
          ? from(this.startSession(user))
          : throwError(() => new Error('Usuario o contraseña incorrectos.')),
      ),
    );
  }

  /** Lee la sesión cifrada. Si falta, está alterada o expiró, devuelve null. */
  async restoreSession(): Promise<Session | null> {
    const stored = localStorage.getItem(SESSION_KEY);
    if (stored) {
      try {
        const session = JSON.parse(await this.encryption.decrypt(stored)) as Session;
        if (session.expiresAt > Date.now()) {
          this.session.next(session);
          return session;
        }
      } catch {
        console.error("Vuelva a iniciar sesión")
      }
    }
    this.logout();
    return null;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.session.next(null);
  }

  private async startSession({ username, name }: User): Promise<Session> {
    const expiresAt = Date.now() + environment.sessionMinutes * 60_000;
    const session: Session = { username, name, expiresAt };
    localStorage.setItem(SESSION_KEY, await this.encryption.encrypt(JSON.stringify(session)));
    this.session.next(session);
    return session;
  }
}
