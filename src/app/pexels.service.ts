import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { from, map, Observable, of, switchMap } from 'rxjs';
import { Firestore, collection, doc, setDoc, deleteDoc, collectionData, getDoc } from '@angular/fire/firestore';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class PexelsService {

  private http = inject(HttpClient);
  private firestore = inject(Firestore);
  private auth = inject(Auth);
  private authService = inject(AuthService);
  private router = inject(Router);

  private baseUrl = 'https://api.pexels.com/v1';

  /**
   * This signal holds the list of favorite IDs (as strings)
   * It will be kept in sync with Firestore by our listener
   */
  favorites = signal<any[]>([]);

  /**
   * Computed value: returns a Set for quick lookup (O(1) instead of O(n))
   */
  isFavoriteMap = computed(() => {
    return new Set(this.favorites());
  });

  constructor() {
    // Start the real-time Firestore listener once when the service is created
    this.initFavoritesListener();

    // Just for debug: watch when favorites change
    effect(() => {
      console.log('Favorites changed:', this.favorites());
    });
  }

  /**
   * Start a Firestore listener that keeps this.favorites in sync with user's favorites collection
   */
  private initFavoritesListener() {
    // Listen to auth changes first: we need to know who is logged in
    onAuthStateChanged(this.auth, (user) => {
      if (user) {
        console.log('User logged in, starting Firestore listener...');
        const favCollection = collection(this.firestore, `users/${user.uid}/favorites`);
        collectionData(favCollection, { idField: 'id' }).subscribe((photos: any[]) => {
          // photos is the full list of favorite documents
          this.favorites.set(photos);
          console.log('Loaded favorites from Firestore:', photos);
        });
      } else {
        console.log('User logged out, clearing favorites');
        this.favorites.set([]); // clear favorites when user logs out
      }
    });
  }

  /**
   * Search photos using Pexels API
   */
  searchPhotos(query: string, perPage: number, page: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/search?query=${query}&per_page=${perPage}&page=${page}`);
  }

  /**
   * Save or remove a favorite photo
   * If the photo already exists: remove it
   * Else: add it
   */
  saveFavorite(photo: any) {
    const currentUser = this.auth.currentUser;
    if (!currentUser) {
      this.authService.loginWithGoogle().subscribe({
        next: (result: any) => {
          if (result) {
            this.router.navigate(['/']);
          } else {
            console.log('Login failed or was cancelled');
          }
        },
        error: (error) => {
          console.error('Sign-in error:', error);
        }
      });
      // important: stop here!
      return of({ status: 'error', message: 'User not logged in' });
    }
  
    const photoData = {
      id: photo.id,
      url: photo.src.large,
      photographer: photo.photographer,
      alt: photo.alt,
      src: photo.src
    };
  
    const photoRef = doc(this.firestore, `users/${currentUser.uid}/favorites`, photo.id.toString());
  
    return from(getDoc(photoRef)).pipe(
      switchMap((docSnap) => {
        if (docSnap.exists()) {
          this.favorites.update(favs => favs.filter(p => p.id !== photo.id));
          return from(deleteDoc(photoRef)).pipe(
            map(() => ({ status: 'removed', message: 'Removed from favorites' }))
          );
        } else {
          this.favorites.update(favs => [...favs, photoData]);
          return from(setDoc(photoRef, photoData)).pipe(
            map(() => ({ status: 'saved', message: 'Saved to favorites!' }))
          );
        }
      })
    );
  }
  
  /**
   * Download an image (unchanged from your code)
   */
  downloadImage(url: string, filename: string) {
    this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
      const a = document.createElement('a');
      const objectUrl = URL.createObjectURL(blob);
      a.href = objectUrl;
      a.download = filename + '.jpeg';
      a.click();
      URL.revokeObjectURL(objectUrl);
    });
  }
}
