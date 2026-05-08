import { Component, inject, Signal } from '@angular/core';
import { Router } from '@angular/router';
import { PexelsService } from '../pexels.service';

@Component({
  selector: 'app-photo-modal',
  imports: [],
  templateUrl: './photo-modal.component.html',
  styleUrl: './photo-modal.component.scss'
})
export class PhotoModalComponent {
  photoDetails: any;

  private pexelsService = inject(PexelsService);
  private router = inject(Router);

  photos: Signal<any[]> = this.pexelsService.favorites;  // bind to the reactive signal

 // your photo array
  currentIndex: number = 0;
  currentPhoto: any;
  photoList: any;


  ngOnInit() {
    const state = history.state;

    if (!state.photoDetails) {
      this.router.navigate(['/']);
      return;
    }

    this.photoDetails = state.photoDetails;

    // Instead of using static state.photoList,
    // find the index directly in the real-time list
    const favoritesList = this.photos();

    if (favoritesList.length > 0) {
      this.currentIndex = favoritesList.findIndex(
        (p: any) => p.id === this.photoDetails?.id
      );

      // fallback: if photo not found, set to 0
      if (this.currentIndex === -1) {
        this.currentIndex = 0;
      }
    }
  }
  
  saveToFavorites(photoDetail: any) {
    this.pexelsService.saveFavorite(photoDetail).subscribe(resp => {
      console.log("Save fav" + resp);
    })
  }

  downloadImage(url: string, filename: string) {
    this.pexelsService.downloadImage(url, filename);
  }

  isFavorite(photoId: string): boolean {
    return this.pexelsService.favorites().some(p => p.id === photoId.toString());
  }
  
  prevPhoto() {
    this.photoList = this.photos();  // get current value
  
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.photoDetails = this.photoList[this.currentIndex];
    }
  }
  
  nextPhoto() {
    this.photoList = this.photos();  // get current value
  
    if (this.currentIndex < this.photoList.length - 1) {
      this.currentIndex++;
      this.photoDetails = this.photoList[this.currentIndex];
    }
  }
  
}

