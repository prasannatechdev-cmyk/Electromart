import { Component, OnInit } from '@angular/core';
import { Header } from '../../../header/header';
import { Footer } from '../../../footer/footer';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrderService } from '../../../../services/order-service';
import { CartService } from '../../../../services/cart-service';
import { FormsModule } from '@angular/forms';
import { CommonModule, LowerCasePipe, TitleCasePipe } from '@angular/common';
import { CategoryFilters } from '../../../category-filters/category-filters';

@Component({
  selector: 'app-accessory-filters',
  standalone:true,
  imports: [TitleCasePipe,LowerCasePipe,Header,Footer,RouterLink,FormsModule,CommonModule],
  templateUrl: './accessory-filters.html',
  styleUrl: './accessory-filters.css',
})
export class AccessoryFilters {

// accessories:any='text'


// accessories = [
//     {
//       id: 1,
//       name: 'Earphones',
//       description: 'Wireless earbuds and earphones for an immersive listening experience.',
//       image: '/images/mobile11.jpg',
//       link:'/accessoryfilters'
//     },
//     {
//       id: 2,
//       name: 'Keyboards',
//       description: 'Mechanical, wireless and gaming keyboards for every setup.',
//       image: '/images/mobile11.jpg',
//       link:'/accessoryfilters'
//     },
//     {
//       id: 3,
//       name: 'Mouses',
//       description: 'Wireless, wired and gaming mice designed for smooth control.',
//       image: '/images/mobile11.jpg',
//       link:'/accessoryfilters'
//     }
//   ];




// Selected accessory from URL
  accessoryName = '';


  // All products for selected accessory
  allProducts: any[] = [];


  // Products currently displayed
  displayedProducts: any[] = [];


  // Current navbar selection
  activeFilter = 'All';


  // Options shown below navbar
  filterOptions: string[] = [];


  constructor(private route: ActivatedRoute,private cartservice:CartService,private orderservice:OrderService) {

    this.route.paramMap.subscribe(params => {

      this.accessoryName =
        params.get('name') || '';

      this.loadProducts();

    });

  }


  // ==========================================
  // LOAD PRODUCTS
  // ==========================================

  loadProducts() {

    this.activeFilter = 'All';

    this.filterOptions = [];


    // ========================================
    // EARPHONES
    // ========================================

    if (
      this.accessoryName.toLowerCase() === 'earphones'
    ) {

      this.allProducts = [

        {
          id: 1,
          name: 'Boat Airdopes 141',
          brand: 'Boat',
          price: 1299,
          type: 'Wireless',
          rating: 4.5,
          image: '/images/earphone1.jpg'
        },

        {
          id: 2,
          name: 'Boat Rockerz 255',
          brand: 'Boat',
          price: 999,
          type: 'Wired',
          rating: 4.3,
          image: '/images/earphone2.jpg'
        },

        {
          id: 3,
          name: 'Noise Buds VS104',
          brand: 'Noise',
          price: 1499,
          type: 'TWS',
          rating: 3.4,
          image: '/images/earphone3.jpg'
        },

        {
          id: 4,
          name: 'OnePlus Nord Buds',
          brand: 'OnePlus',
          price: 1999,
          type: 'Wireless',
          rating: 4.6,
          image: '/images/earphone4.jpg'
        },

        {
          id: 5,
          name: 'JBL Tune Buds',
          brand: 'JBL',
          price: 2999,
          type: 'Wireless',
          rating: 4.7,
          image: '/images/earphone5.jpg'
        },

        {
          id: 6,
          name: 'Sony WF-C500',
          brand: 'Sony',
          price: 4499,
          type: 'TWS',
          rating: 4.8,
          image: '/images/earphone6.jpg'
        }

      ];

    }


    // ========================================
    // KEYBOARDS
    // ========================================

    else if (
      this.accessoryName.toLowerCase() === 'keyboards'
    ) {

      this.allProducts = [

        {
          id: 1,
          name: 'Logitech K380',
          brand: 'Logitech',
          price: 2499,
          type: 'Wireless',
          rating: 4.6,
          image: '/images/keyboard1.jpg'
        },

        {
          id: 2,
          name: 'HP Wireless Keyboard',
          brand: 'HP',
          price: 1299,
          type: 'Wireless',
          rating: 4.4,
          image: '/images/keyboard2.jpg'
        },

        {
          id: 3,
          name: 'Dell KB216',
          brand: 'Dell',
          price: 999,
          type: 'Wired',
          rating: 4.3,
          image: '/images/keyboard3.jpg'
        },

        {
          id: 4,
          name: 'Redragon K552',
          brand: 'Redragon',
          price: 3499,
          type: 'Mechanical',
          rating: 4.7,
          image: '/images/keyboard4.jpg'
        },

        {
          id: 5,
          name: 'Cosmic Byte Gaming Keyboard',
          brand: 'Cosmic Byte',
          price: 2999,
          type: 'Gaming',
          rating: 4.5,
          image: '/images/keyboard5.jpg'
        }

      ];

    }


    // ========================================
    // MOUSES
    // ========================================

    else if (
      this.accessoryName.toLowerCase() === 'mouses'
    ) {

      this.allProducts = [

        {
          id: 1,
          name: 'Logitech Wireless Mouse',
          brand: 'Logitech',
          price: 899,
          type: 'Wireless',
          rating: 4.5,
          image: '/images/mouse1.jpg'
        },

        {
          id: 2,
          name: 'HP Bluetooth Mouse',
          brand: 'HP',
          price: 799,
          type: 'Bluetooth',
          rating: 4.3,
          image: '/images/mouse2.jpg'
        },

        {
          id: 3,
          name: 'Dell Wireless Mouse',
          brand: 'Dell',
          price: 999,
          type: 'Wireless',
          rating: 4.4,
          image: '/images/mouse3.jpg'
        },

        {
          id: 4,
          name: 'Redragon Gaming Mouse',
          brand: 'Redragon',
          price: 1499,
          type: 'Gaming',
          rating: 4.6,
          image: '/images/mouse4.jpg'
        },

        {
          id: 5,
          name: 'Lenovo Wireless Mouse',
          brand: 'Lenovo',
          price: 1099,
          type: 'Wireless',
          rating: 4.4,
          image: '/images/mouse5.jpg'
        }

      ];

    }


    // Initially show everything

    this.displayedProducts = [...this.allProducts];

  }


  // ==========================================
  // NAVBAR FILTER CLICK
  // ==========================================

  selectFilter(filter: string) {

    this.activeFilter = filter;


    // ALL

    if (filter === 'All') {

      this.filterOptions = [];

      this.displayedProducts =
        [...this.allProducts];

      return;

    }


    // BRANDS

    if (filter === 'Brands') {

      this.filterOptions =
        this.getUniqueBrands();

      return;

    }


    // PRICE

    if (filter === 'Price') {

      this.filterOptions = [

        'Under ₹1000',

        '₹1000 - ₹2000',

        '₹2000 - ₹5000',

        'Above ₹5000'

      ];

      return;

    }


    // TYPE

    if (filter === 'Type') {

      this.filterOptions =
        this.getUniqueTypes();

      return;

    }


    // RATING

    if (filter === 'Rating') {

      this.filterOptions = [

        '4★ & above',

        '3★ & above'

      ];

      return;

    }

  }


  // ==========================================
  // BRAND OPTIONS
  // ==========================================

  getUniqueBrands(): string[] {

    return [
      ...new Set(
        this.allProducts.map(product => product.brand)
      )
    ];

  }


  // ==========================================
  // TYPE OPTIONS
  // ==========================================

  getUniqueTypes(): string[] {

    return [
      ...new Set(
        this.allProducts.map(product => product.type)
      )
    ];

  }


  // ==========================================
  // OPTION CLICK
  // ==========================================

  selectOption(option: string) {

    // BRAND

    if (this.activeFilter === 'Brands') {

      this.displayedProducts =
        this.allProducts.filter(
          product => product.brand === option
        );

    }


    // TYPE

    else if (this.activeFilter === 'Type') {

      this.displayedProducts =
        this.allProducts.filter(
          product => product.type === option
        );

    }


    // PRICE

    else if (this.activeFilter === 'Price') {

      if (option === 'Under ₹1000') {

        this.displayedProducts =
          this.allProducts.filter(
            product => product.price < 1000
          );

      }

      else if (option === '₹1000 - ₹2000') {

        this.displayedProducts =
          this.allProducts.filter(
            product =>
              product.price >= 1000 &&
              product.price <= 2000
          );

      }

      else if (option === '₹2000 - ₹5000') {

        this.displayedProducts =
          this.allProducts.filter(
            product =>
              product.price > 2000 &&
              product.price <= 5000
          );

      }

      else if (option === 'Above ₹5000') {

        this.displayedProducts =
          this.allProducts.filter(
            product => product.price > 5000
          );

      }

    }


    // RATING

    else if (this.activeFilter === 'Rating') {

      if (option === '4★ & above') {

        this.displayedProducts =
          this.allProducts.filter(
            product => product.rating >= 4
          );

      }

      else if (option === '3★ & above') {

        this.displayedProducts =
          this.allProducts.filter(
            product => product.rating >= 3
          );

      }

    }

  }


  // ==========================================
  // BUY
  // ==========================================

  // buyProduct(product: any) {

  //   console.log('Buy Now:', product);

  // }


  // ==========================================
  // CART
  // ==========================================

  // addToCart(product: any) {

  //   console.log('Add to Cart:', product);

  // }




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
