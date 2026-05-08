import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { PhotoCardComponent } from '../photo-card/photo-card.component';
import { PhotoModalComponent } from '../photo-modal/photo-modal.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';



@Component({
  selector: 'app-home',
  imports: [PhotoCardComponent, SearchBarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
