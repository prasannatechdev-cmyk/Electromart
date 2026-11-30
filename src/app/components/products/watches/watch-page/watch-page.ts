import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';
import { Header } from '../../../header/header';
import { Footer } from '../../../footer/footer';
import { CategoryFilters } from '../../../category-filters/category-filters';



@Component({
  selector: 'app-watch-page',
  imports: [RouterOutlet,CommonModule,FormsModule,Header,Footer,CategoryFilters],
  templateUrl: './watch-page.html',
  styleUrl: './watch-page.css',
})
export class WatchPage {

wsec:any='text'

 constructor(public router: Router) { }

  blockroutes = ['watchbrands', 'watchprices', 'watchrams', 'watchstorages', 'watchnetworks', 'watchbatteries', 'watchratings'];


  isChildRouteActive(): boolean {

    for (let i = 0; i < this.blockroutes.length; i++) {

      if (this.router.url.includes(this.blockroutes[i])) {
        return true;
      }

    }

    return false;
  }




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
