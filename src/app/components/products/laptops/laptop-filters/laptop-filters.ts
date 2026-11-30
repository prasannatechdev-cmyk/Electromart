import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../../../header/header';
import { Footer } from '../../../footer/footer';
import { CategoryFilters } from '../../../category-filters/category-filters';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../../../services/cart-service';
import { OrderService } from '../../../../services/order-service';



@Component({
  selector: 'app-laptop-filters',
  imports: [FormsModule,CommonModule,Header,Footer,CategoryFilters],
  templateUrl: './laptop-filters.html',
  styleUrl: './laptop-filters.css',
})
export class LaptopFilters implements OnInit{

brandName: string | null = null;
  priceName: string | null = null;
  ramName: string | null = null;
  storageName: string | null = null;
  networkName: string | null = null;
  batteryName: string | null = null;
  ratingName: string | null = null;

  laptops = [

    {
      id: 1,
      name: 'Galaxy S24',
      brand: 'Samsung',
      price: 20000,
      ram: '2GB',
      storage: '128GB',
      network: '5G',
      battery: '3240mAh',
      rating: 4.6,
      image: '/images/laptop3.jpg'
    },
    {
      id: 2,
      name: 'Galaxy S24',
      brand: 'Samsung',
      price: 40000,
      ram: '4GB',
      storage: '120GB',
      network: '4G',
      battery: '6000mAh',
      rating: 4.2,
      image: 'images/laptop3.jpg'
    },
    {
      id: 3,
      name: 'Galaxy S24',
      brand: 'Samsung',
      price: 20000,
      ram: '3GB',
      storage: '64GB',
      network: '5G',
      battery: '5000mAh',
      rating: 3.0,
      image: 'images/laptop3.jpg'
    },
    {
      id: 4,
      name: 'iPhone 15',
      brand: 'Apple',
      price: 70000,
      ram: '2GB',
      storage: '128GB',
      network: '3G',
      battery: '5000mAh',
      rating: 3.6,
      image: 'images/laptop3.jpg'
    },
    {
      id: 5,
      name: 'iPhone 15',
      brand: 'Apple',
      price: 50000,
      ram: '2GB',
      storage: '120GB',
      network: '4G',
      battery: '6000mAh',
      rating: 5.0,
      image: 'images/laptop3.jpg'
    },
    {
      id: 6,
      name: 'iPhone 15',
      brand: 'Apple',
      price: 40000,
      ram: '4GB',
      storage: '64GB',
      network: '5G',
      battery: '3240mAh',
      rating: 3.2,
      image: 'images/laptop3.jpg'
    },
    {
      id: 7,
      name: 'Redmi Note 13',
      brand: 'Xiaomi',
      price: 18000,
      ram: '2GB',
      storage: '120GB',
      network: '3G',
      battery: '3240mAh',
      rating: 4.0,
      image: 'images/laptop3.jpg'
    },
    {
      id: 8,
      name: 'Redmi Note 13',
      brand: 'Xiaomi',
      price: 80000,
      ram: '2GB',
      storage: '128GB',
      network: '4G',
      battery: '6000mAh',
      rating: 5.0,
      image: 'images/laptop3.jpg'
    },
    {
      id: 9,
      name: 'Redmi Note 13',
      brand: 'Xiaomi',
      price: 18000,
      ram: '4GB',
      storage: '64GB',
      network: '5G',
      battery: '6000mAh',
      rating: 4.6,
      image: 'images/laptop3.jpg'
    },
    {
      id: 10,
      name: 'Redmi Note 13',
      brand: 'Xiaomi',
      price: 18000,
      ram: '4GB',
      storage: '64GB',
      network: '3G',
      battery: '4000mAh',
      rating: 4.3,
      image: 'images/laptop3.jpg'
    },

    {
      id: 11,
      name: 'Redmi Note 13',
      brand: 'Xiaomi',
      price: 18000,
      ram: '4GB',
      storage: '128GB',
      network: '4G',
      battery: '3240mAh',
      rating: 4.9,
      image: 'images/laptop3.jpg'
    },
  ];


  filteredLaptops: any[] = [];

  constructor(private route: ActivatedRoute, private router: Router, private cartservice: CartService, private orderservice: OrderService) { }

  ngOnInit() {

    this.route.paramMap.subscribe(params => {
      this.brandName = params.get('brand');
      this.priceName = params.get('price');
      this.ramName = params.get('ram');
      this.storageName = params.get('storage');
      this.networkName = params.get('network')
      this.batteryName = params.get('battery')
      this.ratingName = params.get('rating')

      if (this.brandName) {
        this.filteredLaptops =
          this.laptops.filter(m => m.brand === this.brandName);
      }
      else if (this.priceName) {
        this.filteredLaptops = this.laptops.filter(
          m => {
            if (this.priceName === 'Under-30000') {
              return m.price < 30000;
            }
            else if (this.priceName === '30000-50000') {
              return m.price >= 30000 && m.price <= 50000;
            }
            else if (this.priceName === 'Above50000') {
              return m.price > 50000;
            }
            return false;
          }
        )

      }
      else if (this.ramName) {
        this.filteredLaptops =
          this.laptops.filter(
            m => m.ram === this.ramName
          );
      }

      else if (this.storageName) {
        this.filteredLaptops = this.laptops.filter(
          m => m.storage === this.storageName
        )

      }
      else if (this.networkName) {
        this.filteredLaptops = this.laptops.filter(
          m => m.network === this.networkName)
      }
      else if (this.batteryName) {
        this.filteredLaptops = this.laptops.filter(
          m => m.battery === this.batteryName
        )

      }
      else if (this.ratingName) {
        this.filteredLaptops = this.laptops.filter(
          m => {
            if (this.ratingName == '3above') {
              return m.rating >= 3

            }
            else if (this.ratingName == '4above') {
              return m.rating >= 4
            }
            else if (this.ratingName == '4.5above') {
              return m.rating >= 4.5
            }
            return true;

          }
        )
      }

      else {
        this.filteredLaptops = this.laptops
      }

    });


  }



  //////// cart /////////////

  showPopup = false;
  selectedProduct: any;

  addtocart(product: any) {

    this.selectedProduct = product;

    this.showPopup = true;

  }

  confirmAdd() {

    this.cartservice.addItem(this.selectedProduct);
    this.showPopup = false;

  }

  cancelAdd() {

    this.showPopup = false;

  }




  ////////// order popups /////////////
  showOrderForm = false;

  selectedorder: any;

  customer = {
    name: '',
    phone: '',
    address: '',
    payment: ''
  };

  buynow(product: any) {

    this.selectedorder = product;

    this.showOrderForm = true;

  }


  confirmOrder(orderform: any) {
    if (orderform.invalid) {
      return;

    }

    const orderData = {

      ...this.selectedorder,

      customerName: this.customer.name,
      phone: this.customer.phone,
      address: this.customer.address,
      payment: this.customer.payment

    };

    this.orderservice.addItems(orderData);

    this.showOrderForm = false;

    window.alert("Order Placed Successfully");



  }




















}
