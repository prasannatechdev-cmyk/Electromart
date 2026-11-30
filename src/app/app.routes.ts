import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { CategoryFilters } from './components/category-filters/category-filters';
import { Cart } from './components/cart/cart';
import { Orders } from './components/orders/orders';
import { MobilePage } from './components/products/mobiles/mobile-page/mobile-page';
import { MobileFilters } from './components/products/mobiles/mobile-filters/mobile-filters';
import { TvPage } from './components/products/tvs/tv-page/tv-page';
import { WatchPage } from './components/products/watches/watch-page/watch-page';
import { AccessoryPage } from './components/products/accessories/accessory-page/accessory-page';
import { LaptopPage } from './components/products/laptops/laptop-page/laptop-page';
import { LaptopFilters } from './components/products/laptops/laptop-filters/laptop-filters';
import { TvFilters } from './components/products/tvs/tv-filters/tv-filters';
import { WatchFilters } from './components/products/watches/watch-filters/watch-filters';
import { AccessoryFilters } from './components/products/accessories/accessory-filters/accessory-filters';
import { SearchResults } from './components/search-results/search-results';




export const routes: Routes = [


{
    path:'', component:Home
},
{
    path:'login', component:Login
},
{
    path:'signup', component:Signup
},
{
    path:'category-filters', component:CategoryFilters
},
{
    path:'cart', component:Cart
},
{
    path:'orders', component:Orders
},
{
    path:'mobile-page', component:MobilePage,
    children: [
            {
                path:'mobile-filters/mobilebrands', component:MobileFilters
            },
            // {
            //     path: 'mobilebrands', component: MobileFilters
            // },       // show all
            {
                path: 'mobile-filters/mobilebrands/:brand', component: MobileFilters,
            },
            {
                path: 'mobile-filters/mobileprices', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobileprices/:price', component: MobileFilters,
            },
            {
                path: 'mobile-filters/mobilerams', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobileram/:ram', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobilestorages', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobilestorage/:storage', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobilenetworks', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobilenetwork/:network', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobilebatteries', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobilebattery/:battery', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobileratings', component: MobileFilters
            },
            {
                path: 'mobile-filters/mobilerating/:rating', component: MobileFilters
            },

        ]

    
},
{
    path:'laptop-page',component:LaptopPage,
    children: [
            {
                path: 'laptopbrands', component: LaptopFilters
            },
            {
                path: 'laptopbrands/:brand', component: LaptopFilters
            },
            {
                path: 'laptopprices', component: LaptopFilters
            },
            {
                path: 'laptopprices/:price', component: LaptopFilters
            },
            {
                path: 'laptoprams', component: LaptopFilters
            },
            {
                path: 'laptoprams/:ram', component: LaptopFilters
            },
            {
                path: 'laptopstorages', component: LaptopFilters
            },
            {
                path: 'laptopstorages/:storage', component: LaptopFilters
            },
            {
                path: 'laptopnetworks', component: LaptopFilters
            },
            {
                path: 'laptopnetworks/:network', component: LaptopFilters
            },
            {
                path: 'laptopbatteries', component: LaptopFilters
            },
            {
                path: 'laptopbatteries/:battery', component: LaptopFilters
            },
            {
                path: 'laptopratings', component: LaptopFilters
            },
            {
                path: 'laptopratings/:rating', component: LaptopFilters
            }

        ]


},
{
    path:'tv-page', component:TvPage,
    children:[
        {
            path:"tvbrands", component:TvFilters
        },
        {
            path:"tvbrands/:brand", component:TvFilters
        },
        {
            path:"tvprices", component:TvFilters
        },
        {
            path:"tvprices/:price", component:TvFilters
        },
        {
            path:"tvrams", component:TvFilters
        },
        {
            path:"tvrams/:ram", component:TvFilters
        },
        {
            path:"tvstorages", component:TvFilters
        },
        {
            path:"tvstorages/:storage", component:TvFilters
        },
        {
            path:"tvnetworks", component:TvFilters
        },
        {
            path:"tvnetworks/:network", component:TvFilters
        },
        {
            path:"tvbatteries", component:TvFilters
        },
        {
            path:"tvbatteries/:battery", component:TvFilters
        },
        {
            path:"tvratings", component:TvFilters
        },
        {
            path:"tvratings/:rating", component:TvFilters
        }


    ]
},
{
    path:'watch-page', component:WatchPage,
        children:[
        {
            path:"watchbrands", component:WatchFilters
        },
        {
            path:"watchbrands/:brand", component:WatchFilters
        },
        {
            path:"watchprices", component:WatchFilters
        },
        {
            path:"watchprices/:price", component:WatchFilters
        },
        {
            path:"watchrams", component:WatchFilters
        },
        {
            path:"watchrams/:ram", component:WatchFilters
        },
        {
            path:"watchstorages", component:WatchFilters
        },
        {
            path:"watchstorages/:storage", component:WatchFilters
        },
        {
            path:"watchnetworks", component:WatchFilters
        },
        {
            path:"watchnetworks/:network", component:WatchFilters
        },
        {
            path:"watchbatteries", component:WatchFilters
        },
        {
            path:"watchbatteries/:battery", component:WatchFilters
        },
        {
            path:"watchratings", component:WatchFilters
        },
        {
            path:"watchratings/:rating", component:WatchFilters
        }


    ]


},

{
    
    path:'accessory-page', component:AccessoryPage,
  
}, 
{
    
    path:'accessoryfilters/:name', component:AccessoryFilters,
  
},  

{
    path:'search-results', component:SearchResults
}


// {
    
//     path:'accessory-page', component:AccessoryPage,
//     children:[
//         {
//             path:'earphones',component:AccessoryFilters
//         },
//         {
//             path:'keyboards',component:AccessoryFilters
//         },
//         {
//             path:'mouses',component:AccessoryFilters
//         }
//     ]
  
// },

























];
