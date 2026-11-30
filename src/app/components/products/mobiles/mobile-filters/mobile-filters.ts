import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../../../services/order-service';
import { CartService } from '../../../../services/cart-service';



@Component({
  selector: 'app-mobile-filters',
  imports: [FormsModule,CommonModule],
  templateUrl: './mobile-filters.html',
  styleUrl: './mobile-filters.css',
})
export class MobileFilters implements OnInit{


// @Input() mbrands:any;
  brandName:string|null=null;
  priceName:string|null=null;
  ramName:string|null=null;
  storageName:string|null=null;
  networkName:string|null=null;
  batteryName:string|null=null;
  ratingName:string|null=null;

  mobiles = [

    { 
      id:1,
      name:'Galaxy S24', 
      brand:'Samsung',
      price:20000,
      ram:'2GB',
      storage:'128GB',
      network:'5G',
      battery: '3240mAh',
      rating: 4.6,
      image:'images/mobile11.jpg' 
    },
    { 
      id:2,
      name:'Galaxy S24', 
      brand:'Samsung', 
      price:10000,
      ram:'4GB',
      storage:'120GB',
      network:'4G',
      battery: '6000mAh',
      rating: 4.2,
      image:'images/mobile11.jpg' 
    },
    { 
      id:3,
      name:'Galaxy S24', 
      brand:'Samsung', 
      price:20000,
      ram:'2GB',
      storage:'64GB',
      network:'5G',
      battery: '5000mAh',
      rating: 3.0,
      image:'images/mobile11.jpg' 
    },
    { 
      id:4,
      name:'iPhone 15', 
      brand:'Apple', 
      price:10000,
      ram:'2GB',
      storage:'128GB',
      network:'3G',
      battery: '5000mAh',
      rating: 3.6,
      image:'images/mobile11.jpg' 
    },
    { 
      id:5,
      name:'iPhone 15', 
      brand:'Apple', 
      price:50000,
      ram:'2GB',
      storage:'120GB',
      network:'4G',
      battery: '6000mAh',
      rating: 5.0,
      image:'images/mobile11.jpg' 
    },
    { 
      id:6,
      name:'iPhone 15', 
      brand:'Apple', 
      price:40000,
      ram:'4GB',
      storage:'64GB',
      network:'5G',
      battery: '3240mAh',
      rating: 3.2,
      image:'images/mobile11.jpg' 
    },
    { 
      id:7,
      name:'Redmi Note 13', 
      brand:'Xiaomi', 
      price:18000,
      ram:'2GB',
      storage:'120GB',
      network:'3G',
      battery: '3240mAh',
      rating: 4.0,
      image:'images/mobile11.jpg' 
    },
    { 
      id:8,
      name:'Redmi Note 13', 
      brand:'Xiaomi', 
      price:80000,
      ram:'2GB',
      storage:'128GB',
      network:'4G',
      battery: '6000mAh',
      rating: 5.0,
      image:'images/mobile11.jpg' 
    },
    { 
      id:9,
      name:'Redmi Note 13', 
      brand:'Xiaomi', 
      price:18000,
      ram:'4GB',
      storage:'64GB',
      network:'5G',
      battery: '6000mAh',
      rating: 4.6,
      image:'images/mobile11.jpg' 
    },
    { 
      id:10,
      name:'Redmi Note 13', 
      brand:'Xiaomi', 
      price:18000,
      ram:'4GB',
      storage:'64GB',
      network:'3G',
      battery: '4000mAh',
      rating: 4.3,
      image:'images/mobile11.jpg' 
    },
  
    { 
      id:11,
      name:'Redmi Note 13', 
      brand:'Xiaomi', 
      price:18000,
      ram:'4GB',
      storage:'128GB',
      network:'4G',
      battery: '3240mAh',
      rating: 4.9,
      image:'images/mobile11.jpg' 
    },
  ];
 

   filteredMobiles:any[]=[];

  constructor(private route:ActivatedRoute, private router:Router,private cartservice:CartService,private orderservice:OrderService){}

  ngOnInit(){

    this.route.paramMap.subscribe(params => {
      this.brandName = params.get('brand');
      this.priceName = params.get('price');
      this.ramName = params.get('ram');
      this.storageName=params.get('storage');
      this.networkName=params.get('network')
      this.batteryName=params.get('battery')
      this.ratingName=params.get('rating')

      if(this.brandName){
        this.filteredMobiles =
         this.mobiles.filter(m=>m.brand===this.brandName);
      }
      else if(this.priceName)
        {
        this.filteredMobiles=this.mobiles.filter(
          m => {
            if(this.priceName==='Under-20000')
            {
              return m.price<20000;
            }
            else if(this.priceName==='20000-40000'){
              return m.price>=20000 && m.price<=40000;
            }
            else if(this.priceName==='Above40000'){
              return m.price>40000;
            }
            return false;
          }
        )

      }
      else if(this.ramName)
      {
           this.filteredMobiles =
              this.mobiles.filter(
              m => m.ram === this.ramName
              );
      }

      else if(this.storageName){
        this.filteredMobiles=this.mobiles.filter(
          m=>m.storage === this.storageName
        )

      } 
      else if(this.networkName){
        this.filteredMobiles=this.mobiles.filter(
          m=>m.network===this.networkName)
      }
      else if(this.batteryName){
        this.filteredMobiles=this.mobiles.filter(
          m=>m.battery===this.batteryName
        )

      } 
      else if(this.ratingName){
        this.filteredMobiles=this.mobiles.filter(
          m=>{
              if( this.ratingName == '3above')
                {
                  // return m.rating >= 3.0  && m.rating <4.0
                  return m.rating >=3

                }
              else if(this.ratingName == '4above')  
              {
                // return m.rating >= 4.0 && m.rating <4.5
                return m.rating >=4
              }
              else if (this.ratingName == '4.5above') 
              {
                // return m.rating >=4.5 && m.rating<=5.0
                return m.rating >=4.5
              }
              return true;

          }
        )
      }



      else{
        this.filteredMobiles=this.mobiles
      }

      // return true;
    
      






    });

 }

//////// cart /////////////
  
showPopup = false;
selectedProduct: any;

addtocart(product:any){

  this.selectedProduct = product;

  this.showPopup = true;  

}

confirmAdd(){

  this.cartservice.addItem(this.selectedProduct);
  this.showPopup = false;

}

cancelAdd(){

  this.showPopup = false;

}




////////// order /////////////
showOrderForm = false;

selectedorder:any;

customer = {
  name:'',
  phone:'',
  address:'',
  payment:''
};


buynow(product:any){
  this.selectedorder = product;
  this.showOrderForm = true;

}



confirmOrder(orderform:any){
  if(orderform.invalid){
    return alert("please fill the form");

  }

  const orderData = {

    ...this.selectedorder,

    customerName:this.customer.name,
    phone:this.customer.phone,
    address:this.customer.address,
    payment:this.customer.payment

  };

  this.orderservice.addItems(orderData);

  this.showOrderForm = false;

  window.alert("Order Placed Successfully");



}









}
