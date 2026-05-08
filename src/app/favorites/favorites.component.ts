import { Component, inject } from '@angular/core';
import { PexelsService } from '../pexels.service';
import { Router } from '@angular/router';
import { TitleCasePipe } from '@angular/common';


@Component({
  selector: 'app-favorites',
  imports: [TitleCasePipe],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.scss'
})
export class FavoritesComponent {
  private pexelService = inject(PexelsService);
  private route = inject (Router)
  favorites = this.pexelService.favorites;


  openDetailedPage(result : any){
    this.route.navigate(['/photoDetail', result.id], {state:{photoDetails: result, photoList: this.favorites()  }});
  }

  downloadImage(url: string, filename: string){
    this.pexelService.downloadImage(url, filename);
  }

}
