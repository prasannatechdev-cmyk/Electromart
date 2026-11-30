import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SearchProductService } from '../../services/search-product-service';

@Component({
  selector: 'app-search-results',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css',
})
export class SearchResults implements OnInit {

  searchText =''
  products: any[] = [];


  constructor(
    private route: ActivatedRoute,
    private searchProductService: SearchProductService
  ) {}

   ngOnInit() {

    this.route.queryParams.subscribe(params => {

      this.searchText =
        params['search'] || '';


      this.products =
        this.searchProductService
          .searchProducts(this.searchText);

    });

  }





}
