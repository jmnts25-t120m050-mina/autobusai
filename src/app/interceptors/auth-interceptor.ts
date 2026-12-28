import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { from, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth-service';

/** Prideda prisijungusio vartotojo žetoną tik prie duombazės užklausų. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.apiUrl || !req.url.startsWith(environment.apiUrl + '/')) {
    return next(req);
  }
  return from(inject(AuthService).getToken()).pipe(
    switchMap((token) => next(token ? req.clone({ setParams: { auth: token } }) : req)),
  );
};
