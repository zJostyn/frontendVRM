import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class CookieInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    
    // Clonamos la petición y le decimos: "Oye, lleva las credenciales (cookies) contigo"
    const requestWithCookies = request.clone({
      withCredentials: true
    });

    return next.handle(requestWithCookies);
  }
}