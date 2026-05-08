import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SearchBarService {
  isInputFocused = signal<boolean>(false);
  searchQueries = signal<string[]>(["Free Stock Photos"]); 

  
  constructor() {
    if (typeof window !== 'undefined') {
      const storedQuery = localStorage.getItem('searchHistory');
      if (storedQuery) {
        const parsedQuery = JSON.parse(storedQuery);
        if (Array.isArray(parsedQuery) && parsedQuery.length > 0) {
           this.searchQueries.set(JSON.parse(storedQuery));
        }
      }
    }
   }


  setFocusState(focused: boolean) {
   this.isInputFocused.set(focused);
  }

  getFocusState(){
    return this.isInputFocused();
  }

  updateSearch(latestSearch: string) {
    this.setFocusState(true);
    const currentSearchHistory = this.searchQueries();
    if(latestSearch != ''){
      const updatedSearch = [latestSearch, ...currentSearchHistory.filter(q => q !== latestSearch)];
      let topThreeSearch = updatedSearch.slice(0, 3);
      this.searchQueries.set(topThreeSearch); 
      localStorage.setItem('searchHistory', JSON.stringify(topThreeSearch));
    }
  }

  clearSearchHistory(){
    this.searchQueries.set([]);
    localStorage.setItem('searchHistory', JSON.stringify([]));
  }

}
