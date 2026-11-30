import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SearchProductService } from '../../services/search-product-service';

@Component({
  selector: 'app-header',
  standalone:true,
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

showLogoutPopup = false

isLoggedIn = false;

  username = '';

constructor(
    private authservice: AuthService,
    private searchProductService:SearchProductService,
    private router:Router
  ) {

    this.checkLogin();

  }

checkLogin() {

    this.isLoggedIn =
      this.authservice.isLoggedIn();

    this.username =
      this.authservice.getUsername();

  }


  logout() {
    this.showLogoutPopup =true
    this.authservice.logout();

    this.checkLogin();

  }




// SEARCH TEXT

  searchText = '';


  // SEARCH SUGGESTIONS

  suggestions: any[] = [];

 // SEARCH 

  // SEARCH

  searchProducts() {

    this.suggestions =
      this.searchProductService
        .searchProducts(this.searchText);

  }

   // SELECT SUGGESTION

  selectSuggestion(product: any) {

    this.searchText = product.name;

    this.suggestions = [];

   // Navigate according to category

    if (product.category === 'Mobile') {

      this.router.navigate(['/mobile-page/mobilebrands']);

    }

    else if (product.category === 'Laptop') {

      this.router.navigate(['/laptop-page/laptopbrands']);

    }

    else if (product.category === 'TV') {

      this.router.navigate(['/tv-page/tvbrands']);

    }

    else if (product.category === 'Watch') {

      this.router.navigate(['/watch-page/watchbrands']);

    }

    else if (product.category === 'Accessories') {

      this.router.navigate(['/accessory-page/accessorybrands']);

    }

  }












  

}
