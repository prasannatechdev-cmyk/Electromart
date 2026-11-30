import { Component } from '@angular/core';
import { Header } from '../../../header/header';
import { Footer } from '../../../footer/footer';
import { CategoryFilters } from '../../../category-filters/category-filters';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-accessory-page',
  imports: [Header,Footer,CategoryFilters,RouterLink,RouterOutlet],
  templateUrl: './accessory-page.html',
  styleUrl: './accessory-page.css',
})
export class AccessoryPage {

// accessories:any='text'

 accessories = [
    {
      id: 1,
      name: 'Earphones',
      description: 'Wireless earbuds and earphones for an immersive listening experience.',
      image: '/images/mobile11.jpg',
      // link:'/accessoryfilters'
    },
    {
      id: 2,
      name: 'Keyboards',
      description: 'Mechanical, wireless and gaming keyboards for every setup.',
      image: '/images/mobile11.jpg',
      // link:'/accessoryfilters'
    },
    {
      id: 3,
      name: 'Mouses',
      description: 'Wireless, wired and gaming mice designed for smooth control.',
      image: '/images/mobile11.jpg',
      // link:'/accessoryfilters'
    }
  ];

 






}
