import { Component } from '@angular/core';
import { Header } from '../../../header/header';
import { Footer } from '../../../footer/footer';
import { CategoryFilters } from '../../../category-filters/category-filters';
import { Router } from '@angular/router';

@Component({
  selector: 'app-laptop-page',
  imports: [Header,Footer,CategoryFilters],
  templateUrl: './laptop-page.html',
  styleUrl: './laptop-page.css',
})
export class LaptopPage {


// laptop section from "category-filters" component
  lsec = 'text';



  constructor(public router: Router) { }

  blockroutes = ['laptopbrands', 'laptopprices', 'laptoprams', 'laptopstorages', 'laptopnetworks', 'laptopbatteries', 'laptopratings'];


  isChildRouteActive(): boolean {

    for (let i = 0; i < this.blockroutes.length; i++) {

      if (this.router.url.includes(this.blockroutes[i])) {
        return true;
      }

    }

    return false;
  }



  laptophomeimage = 'text';

  cards: { title: string; text: string }[] = [
    {
      title: 'Mobile Brands1',
      text: '1Explore a wide range of mobile brands and find the perfect one for you.',
    },
    {
      title: 'Mobile Brands2',
      text: '2Explore a wide range of mobile brands and find the perfect one for you.',
    },
    {
      title: 'Mobile Brands3',
      text: '3Explore a wide range of mobile brands and find the perfect one for you.',
    },
    {
      title: 'Mobile Brands4',
      text: '4Explore a wide range of mobile brands and find the perfect one for you.',
    }



  ]








}
