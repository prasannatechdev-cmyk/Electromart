import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class OrderService {

  // orderItems:any[]=[]

  orderItems:any[] = JSON.parse(localStorage.getItem('order') || '[]')


  addItems(order:any){
    this.orderItems.push(order)
      localStorage.setItem('order', JSON.stringify(this.orderItems));

  }

  getItems(){
    return this.orderItems
    
  }

  removeItems(index:number){
    this.orderItems.splice(index,1)
          localStorage.setItem('order', JSON.stringify(this.orderItems));
  }




  
}
