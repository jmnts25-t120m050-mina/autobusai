import { HttpErrorResponse } from '@angular/common/http';
import { authErrors, consts } from '../consts';

/** Klaida, kurios tekstas skirtas rodyti vartotojui. */
export class AppError extends Error {}

/** Firebase Authentication klaidos kodas, pvz. EMAIL_EXISTS. */
export function authErrorCode(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) return '';
  const message: unknown = error.error?.error?.message;
  return typeof message === 'string' ? message.split(' ')[0] : '';
}

export function errorMessage(error: unknown): string {
  if (error instanceof AppError) return error.message;
  const known = authErrors[authErrorCode(error)];
  if (known) return known;
  const denied = error instanceof HttpErrorResponse && [401, 403].includes(error.status);
  return denied ? consts.PERMISSION_ERROR : consts.SERVER_ERROR;
}
