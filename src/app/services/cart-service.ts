import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
 
  


//  cartItems: any[] = [];

    cartItems: any[] = JSON.parse(localStorage.getItem('cart') || '[]');

  addItem(product: any){      
    this.cartItems.push(product);
      localStorage.setItem('cart', JSON.stringify(this.cartItems));

  }

  getItems(){
    return this.cartItems;
  }

  removeItem(index: number){
    this.cartItems.splice(index, 1);
      localStorage.setItem('cart', JSON.stringify(this.cartItems));

  }








}
