import { User } from './user.model';

/** Usuarios de demostración. En una app real esto lo valida un servidor. */
export const USERS_MOCK: User[] = [
  { username: 'admin', password: 'admin123', name: 'Administrador' },
];
