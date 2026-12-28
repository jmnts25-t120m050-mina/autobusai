export interface AuthResponse {
  idToken: string;
  email: string;
  refreshToken: string;
  /** Galiojimas sekundėmis; Firebase jį grąžina kaip tekstą. */
  expiresIn: string;
  localId: string;
}

export interface RefreshResponse {
  id_token: string;
  refresh_token: string;
  expires_in: string;
}

export interface Session {
  uid: string;
  email: string;
  idToken: string;
  refreshToken: string;
  expiresAt: number;
  /** Tuščias, kol neįkeltas darbuotojo profilis. */
  companyId: string;
}
