import { Component, ElementRef, HostListener, inject, OnInit, Signal, signal, ViewChild } from '@angular/core';
import { SvgIconComponent } from 'angular-svg-icon';
import { SearchBarService } from '../searchbar.service';
import { PexelsService } from '../pexels.service';


@Component({
  selector: 'app-search-bar',
  imports: [SvgIconComponent],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent {

  searchQueries = signal<string[]>([]);
  searchQuery: Signal<any>;
  pexelService = inject(PexelsService);
  showHistory = signal(true);

  @ViewChild('inputRef') inputRef!: ElementRef;
  @ViewChild('historyRef') historyRef!: ElementRef;
  
  constructor(private searchService: SearchBarService) {
    this.searchQuery = this.searchService.searchQueries;
    this.showHistory.set(false);
  }


  onFocus() {
    this.searchService.setFocusState(true);
    this.showHistory.set(true);
  }
  onBlur() {
    this.searchService.setFocusState(false);
  }

  updateSearch(latestSearch: string) {
    this.searchService.updateSearch(latestSearch);
  }


  clearHistory() {

    this.searchService.clearSearchHistory();

  }

  isInputFocused(){
    return this.searchService.getFocusState();
  }

  loadQuery(query: string) {
    const existing = this.searchService.searchQueries();
    const updated = existing.filter(elem=> elem!= query);
    this.searchService.searchQueries.set([query, ...updated]);
    this.showHistory.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;

    const clickedInput = this.inputRef?.nativeElement.contains(target);
    const clickedHistory = this.historyRef?.nativeElement.contains(target);

    if (!clickedInput && !clickedHistory) {
      this.showHistory.set(false);
    }
  }
}
