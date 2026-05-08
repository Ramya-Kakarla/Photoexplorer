import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { PhotoModalComponent } from './photo-modal/photo-modal.component';
import { authGuard } from './auth.guard';
import { FavoritesComponent } from './favorites/favorites.component';

export const routes: Routes = [

 
    { path: '', component: HomeComponent }, 
    {path:'photoDetail/:id', component: PhotoModalComponent},
    {path:'favorites', component: FavoritesComponent, canActivate: [authGuard]}
];
