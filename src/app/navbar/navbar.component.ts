import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';
import { SearchBarComponent } from '../search-bar/search-bar.component';


@Component({
  selector: 'app-navbar',
  imports: [RouterModule ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})

export class NavbarComponent {

  private authService = inject(AuthService);
  private router = inject(Router);

  user = this.authService.user;
  
  login() {
    this.authService.loginWithGoogle().subscribe({
      next: (result) => {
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
  }

  logout() {
    this.authService.logout();
  }

  
  goToFavorites() {
    this.router.navigate(['/favorites']);
  }

}
