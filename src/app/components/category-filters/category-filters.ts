import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-category-filters',
  standalone:true,
  imports: [CommonModule,FormsModule,RouterLink,RouterOutlet],
  templateUrl: './category-filters.html',
  styleUrl: './category-filters.css',
})
export class CategoryFilters {

    @Input() mobilesec:any;
    @Input() mobilesecimg:any;
  

    @Input() laptopsec:any;
    @Input() lapmain:any;
    @Input() laptopimg:any;


    @Input() tvsec:any;


    @Input() watchsec:any;

    

    @Input() accsec:any;

    @Input() homeimg:any;






// ----------------- mobile-filters -------------------

  mobilephones = [
 {
  name:"iPhone 15", 
  brand:"Apple",
  // price:10000,
  link:"/mobile-filters/mobilebrands/Apple",
  price: "Under-20000",
  value: 1,
  ram:'2GB',
  storage: '128GB',
  network: '5G',
  battery: '3240mAh',
  rating: '3above',
 },
 {
  name:"Galaxy S24", 
  brand:"Samsung",
  // price:20000,
  link:"/mobile-filters/mobilebrands/Samsung",
  price: "20000-40000",
  value: 2,
  ram:'4GB',
  storage: '120GB',
  network: '3G',
  battery: '5000mAh',
  rating: '4above',
},
 {
  name:"Redmi Note 13", 
  brand:"Xiaomi",
  // price:30000,
  link:"/mobile-filters/mobilebrands/Xiaomi",
  price:  "Above40000",
  value: 3,
  ram:'6GB',
  storage: '64GB',
  network: '4G',
  battery: '6000mAh',
  rating: '4.5above'
}

];


// ----------------- laptop-filters -------------------

laptops=[
  {
    name:"iPhone 15", 
  brand:"Apple",
    price: "Under-30000",
    link:"laptops/laptopfilters/samsung",
     value: 1,
  ram:'2GB',
  storage: '128GB',
  network: '5G',
  battery: '3240mAh',
  rating: '2above',

  },
   {
   name:"Galaxy S24", 
  brand:"Samsung",
    price: "30000-50000",
    link:"laptops/laptopfilters/redmi",
    value: 2,
    ram:'3GB',
    storage: '120GB',
    network: '4G',
    battery: '5000mAh',
    rating: '3above',

  },
   {
    name:"Redmi Note 13", 
  brand:"Xiaomi",
    price: "Above50000",
    link:"laptops/laptopfilters/apple",
    value: 1,
    ram:'4GB',
    storage: '160GB',
    network: '6G',
    battery: '6000mAh',
    rating: '4above',

  }

];


// ----------------- tv-filters -------------------

tvs=[
  {
    name:"iPhone 15", 
  brand:"Apple",
    price: "Under-30000",
    link:"tvs/tvfilters/samsung",
     value: 1,
  ram:'2GB',
  storage: '128GB',
  network: '5G',
  battery: '3240mAh',
  rating: '2above',

  },
   {
   name:"Galaxy S24", 
  brand:"Samsung",
    price: "30000-50000",
    link:"tvs/tvfilters/redmi",
    value: 2,
    ram:'3GB',
    storage: '120GB',
    network: '4G',
    battery: '5000mAh',
    rating: '3above',

  },
   {
    name:"Redmi Note 13", 
  brand:"Xiaomi",
    price: "Above50000",
    link:"tvs/tvfilters/apple",
    value: 1,
    ram:'4GB',
    storage: '160GB',
    network: '6G',
    battery: '6000mAh',
    rating: '4above',

  }

];


// ----------------- watch-filters -------------------

watches=[
  {
   name:"iPhone 15", 
  brand:"Apple",
    price: "Under-30000",
    link:"watches/watchfilters/samsung",
     value: 1,
  ram:'2GB',
  storage: '128GB',
  network: '5G',
  battery: '3240mAh',
  rating: '2above',

  },
   {
   name:"Galaxy S24", 
  brand:"Samsung",
    price: "30000-50000",
    link:"watches/watchfilters/redmi",
    value: 2,
    ram:'3GB',
    storage: '120GB',
    network: '4G',
    battery: '5000mAh',
    rating: '3above',

  },
   {
    name:"Redmi Note 13", 
  brand:"Xiaomi",
    price: "Above50000",
    link:"watches/watchfilters/apple",
    value: 1,
    ram:'4GB',
    storage: '160GB',
    network: '6G',
    battery: '6000mAh',
    rating: '4above',

  }

];



// ----------------- Accessories-cards -------------------

accessories=[
  {
   name:"iPhone 15", 
  brand:"Apple",
    price: "Under-30000",
    // link:"watches/watchfilters/samsung",
     value: 1,
  ram:'2GB',
  storage: '128GB',
  network: '5G',
  battery: '3240mAh',
  rating: '2above',

  },
   {
   name:"Galaxy S24", 
  brand:"Samsung",
    price: "30000-50000",
    // link:"watches/watchfilters/redmi",
    value: 2,
    ram:'3GB',
    storage: '120GB',
    network: '4G',
    battery: '5000mAh',
    rating: '3above',

  },
   {
    name:"Redmi Note 13", 
  brand:"Xiaomi",
    price: "Above50000",
    // link:"watches/watchfilters/apple",
    value: 1,
    ram:'4GB',
    storage: '160GB',
    network: '6G',
    battery: '6000mAh',
    rating: '4above',

  }

];













}
