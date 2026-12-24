export interface Credentials {
  username: string;
  password: string;
}

export interface User extends Credentials {
  name: string;
}

export interface Session {
  username: string;
  name: string;
  expiresAt: number;
}
