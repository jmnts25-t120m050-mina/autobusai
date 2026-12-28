import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, RefreshResponse, Session } from '../models/auth';
import { authErrorCode } from '../utils/errors';

const STORAGE_KEY = 'session';
const EXPIRY_MARGIN_MS = 60_000;

const expiresAt = (seconds: string) => Date.now() + Number(seconds) * 1000 - EXPIRY_MARGIN_MS;

function storedSession(): Session | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
  } catch {
    return null;
  }
}

/** Firebase Authentication užklausos ir prisijungimo sesija. */
@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly current = signal<Session | null>(storedSession());
  private refreshing: Promise<string | null> | null = null;

  public readonly session = this.current.asReadonly();
  public readonly companyId = computed(() => this.current()?.companyId ?? '');
  public readonly loggedIn = computed(() => this.companyId() !== '');

  /** Pradeda sesiją. Vartotojas laikomas prisijungusiu tik iškvietus setCompany(). */
  public async authenticate(
    method: 'signInWithPassword' | 'signUp',
    email: string,
    password: string,
  ): Promise<Session> {
    const data = await this.accounts<AuthResponse>(method, {
      email,
      password,
      returnSecureToken: true,
    });
    const session: Session = {
      uid: data.localId,
      email: data.email,
      idToken: data.idToken,
      refreshToken: data.refreshToken,
      expiresAt: expiresAt(data.expiresIn),
      companyId: '',
    };
    this.setSession(session);
    return session;
  }

  public setCompany(companyId: string) {
    this.patchSession({ companyId });
  }

  /** Grąžina galiojantį žetoną, prireikus jį atnaujina. */
  public async getToken(): Promise<string | null> {
    const session = this.current();
    if (!session || session.expiresAt > Date.now()) return session?.idToken ?? null;
    this.refreshing ??= this.refresh(session.refreshToken).finally(() => (this.refreshing = null));
    return this.refreshing;
  }

  /**
   * Pakeičia prisijungimo el. paštą. Jei projektas reikalauja patvirtinti naują adresą,
   * išsiunčia patvirtinimo laišką ir grąžina false.
   */
  public async changeEmail(email: string): Promise<boolean> {
    const idToken = await this.getToken();
    try {
      const data = await this.accounts<Partial<AuthResponse>>('update', {
        idToken,
        email,
        returnSecureToken: true,
      });
      this.patchSession({
        email: data.email ?? email,
        ...(data.idToken && { idToken: data.idToken }),
        ...(data.refreshToken && { refreshToken: data.refreshToken }),
        ...(data.expiresIn && { expiresAt: expiresAt(data.expiresIn) }),
      });
      return true;
    } catch (error) {
      if (authErrorCode(error) !== 'OPERATION_NOT_ALLOWED') throw error;
      await this.accounts('sendOobCode', {
        requestType: 'VERIFY_AND_CHANGE_EMAIL',
        idToken,
        newEmail: email,
      });
      return false;
    }
  }

  /** Ištrina prisijungimo paskyrą. Sesiją kviečiantysis baigia pats, iškviesdamas clear(). */
  public async deleteAccount(): Promise<void> {
    await this.accounts('delete', { idToken: await this.getToken() });
  }

  public clear() {
    this.setSession(null);
  }

  public async logout(): Promise<void> {
    this.clear();
    await this.router.navigate(['/auth']);
  }

  private accounts<T = unknown>(method: string, body: object): Promise<T> {
    return firstValueFrom(
      this.http.post<T>(
        `https://identitytoolkit.googleapis.com/v1/accounts:${method}?key=${environment.apiKey}`,
        body,
      ),
    );
  }

  private async refresh(refreshToken: string): Promise<string | null> {
    try {
      const data = await firstValueFrom(
        this.http.post<RefreshResponse>(
          `https://securetoken.googleapis.com/v1/token?key=${environment.apiKey}`,
          { grant_type: 'refresh_token', refresh_token: refreshToken },
        ),
      );
      this.patchSession({
        idToken: data.id_token,
        refreshToken: data.refresh_token,
        expiresAt: expiresAt(data.expires_in),
      });
      return data.id_token;
    } catch (error) {
      // 4xx reiškia, kad sesija nebegalioja; tinklo klaidos atveju ją paliekame.
      if (error instanceof HttpErrorResponse && error.status >= 400 && error.status < 500) {
        this.clear();
        return null;
      }
      throw error;
    }
  }

  private patchSession(changes: Partial<Session>) {
    const session = this.current();
    if (session) this.setSession({ ...session, ...changes });
  }

  private setSession(session: Session | null) {
    this.current.set(session);
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_KEY);
  }
}
