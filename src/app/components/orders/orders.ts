import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { OrderService } from '../../services/order-service';

@Component({
  selector: 'app-orders',
  imports: [Header,Footer],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {


constructor(private orderservice:OrderService){}

orderitems:any[]=[]


// 🔴 ADDED

selectedOrder:any;

showDetails=false;


ngOnInit(): void {
  this.orderitems=this.orderservice.getItems()
}

deleteorder(i:any){
  window.alert("deleting order from orders")
  this.orderservice.removeItems(i)
}


// 🔴 ADDED

viewDetails(order:any){

  this.selectedOrder = order;

  this.showDetails = true;

}
closedetails(){
  this.showDetails=false;
}


print(){
  window.print();
}








}
