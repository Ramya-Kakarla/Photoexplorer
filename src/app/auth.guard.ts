import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, authState, GoogleAuthProvider, signInWithPopup } from '@angular/fire/auth';
import { catchError, map, switchMap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { from, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const authService = inject(AuthService);
  const router = inject(Router);
  const provider = new GoogleAuthProvider();
  
  return authState(auth).pipe(
    switchMap(user => {
      if (user && user.uid) {
        console.log(user + " logged " + user.uid); 
        return of(true); // User is logged in
      }

      // If user is not logged in, open Google Sign-In popup
      return from(signInWithPopup(auth, provider)).pipe(
        map(result => {
          console.log('Signed in:', result.user);
          return true;
        }),
        // Optional: handle login failure
        catchError(error => {
          console.error('Login failed or cancelled:', error);
          router.navigate(['/']); //  redirect to home
          return of(false);
        })
      );
    })
  );
};