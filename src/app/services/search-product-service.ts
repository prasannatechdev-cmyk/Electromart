import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SearchProductService {

 products = [

    {
      id: 1,
      name: 'iPhone 15',
      category: 'Mobile',
      price: 60000
    },

    {
      id: 2,
      name: 'Samsung Galaxy S24',
      category: 'Mobile',
      price: 70000
    },

    {
      id: 3,
      name: 'Samsung Galaxy A55',
      category: 'Mobile',
      price: 45000
    },

    {
      id: 4,
      name: 'Dell Laptop',
      category: 'Laptop',
      price: 55000
    },

    {
      id: 5,
      name: 'HP Laptop',
      category: 'Laptop',
      price: 50000
    },

    {
      id: 6,
      name: 'Sony Bravia TV',
      category: 'TV',
      price: 75000
    },

    {
      id: 7,
      name: 'Apple Watch',
      category: 'Watch',
      price: 35000
    },

    {
      id: 8,
      name: 'Sony Headphones',
      category: 'Accessories',
      price: 5000
    }

  ];



 searchProducts(searchText: string) {

    if (!searchText.trim()) {

      return [];

    }

 const searchWords =
      searchText
        .toLowerCase()
        .trim()
        .split(/\s+/);

return this.products.filter(product => {

      const productName =
        product.name.toLowerCase();


      return searchWords.some(word =>
        productName.includes(word)
      );

    });

  }







  
  
}
