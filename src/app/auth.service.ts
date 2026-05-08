import { inject, Injectable } from '@angular/core';
import { Auth, GoogleAuthProvider, signInWithPopup, signOut, User } from '@angular/fire/auth';
import { toSignal } from '@angular/core/rxjs-interop';
import { authState } from 'rxfire/auth';
import { catchError, map } from 'rxjs/operators';
import { from, of } from 'rxjs';
import { SearchBarService } from './searchbar.service';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private auth = inject(Auth);
  private searchService = inject(SearchBarService);

  user = toSignal<User | null>(authState(this.auth), { initialValue: null });

  loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    return from(signInWithPopup(this.auth, provider)).pipe(
      map(result => {
        console.log('Signed in:', result.user);
        return true; // success flag
      }),
      catchError(error => {
        console.error('Login failed or cancelled:', error);
        // optionally show a toast or navigate
        // this.router.navigate(['/']); 
        return of(false); // failure flag
      })
    );
  }

  logout() {
    this.searchService.clearSearchHistory();
    return signOut(this.auth);
  }
}
