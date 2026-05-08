import { Component, effect, inject, signal } from '@angular/core';
import { PexelsService } from '../pexels.service';
import { SearchBarService } from '../searchbar.service';
import { TitleCasePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-photo-card',
  imports: [TitleCasePipe],
  templateUrl: './photo-card.component.html',
  styleUrl: './photo-card.component.scss'
})
export class PhotoCardComponent {
  private pexelService = inject(PexelsService);
  private searchService = inject(SearchBarService);
  private http = inject(HttpClient);
  private route = inject(Router);
  private subscription!: Subscription;

  
  searchQuery = this.searchService.searchQueries;
  currentPage = signal(1);
  perPage = 10;
  totalPages = signal(0); 

  results : any;

  constructor(){
    effect(()=>{
      const query = this.searchQuery()[0];
      const page = this.currentPage(); // reading the current page number so that the backend call happens when it changes

      if(query){
       this.subscription =  this.pexelService.searchPhotos(this.searchQuery()[0], this.perPage, page).subscribe(resp=>{
          console.log(resp)
           this.results  = resp.photos;
           this.totalPages.set(Math.ceil(resp.total_results/this.perPage))
        });
      } 
    })

  }

  downloadImage(url: string, filename: string ) {
    this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
      const a = document.createElement('a');
      const objectUrl = URL.createObjectURL(blob);
      a.href = objectUrl;
      a.download = filename+'.jpeg';
      a.click();
      URL.revokeObjectURL(objectUrl); // clean up
    });
  }

  prevPage(){
    if(this.currentPage() > 1){
      this.currentPage.update(page=> page-1);
    }

  }

  nextPage(){
    if(this.currentPage < this.totalPages){
      this.currentPage.update(page=> page+1);
    }

  }

  openDetailedPage(result : any){
    this.route.navigate(['/photoDetail', result.id], {state:{photoDetails: result}});
  }


  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
