
# ElectroMart

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.2.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.






## Project Structure

src/
│
├── app/
│   │
│   ├── components/                          ← Folder
│   │   │
│   │   ├── home/                            ← Component
│   │   ├── header/                          ← Component
│   │   ├── footer/                          ← Component
│   │   ├── login/                           ← Component
│   │   ├── signup/                          ← Component
│   │   ├── category-filters/                ← Component (Previously MainSection)
│   │   ├── cart/                            ← Component
│   │   ├── orders/                          ← Component
│   │   │
│   │   └── products/                        ← Folder
│   │       │
│   │       ├── mobiles/                     ← Folder
│   │       │   ├── mobile-page/             ← Component
│   │       │   └── mobile-filters/          ← Component
│   │       │
│   │       ├── laptops/                     ← Folder
│   │       │   ├── laptop-page/             ← Component
│   │       │   └── laptop-filters/          ← Component
│   │       │
│   │       ├── tvs/                         ← Folder
│   │       │   ├── tv-page/                 ← Component
│   │       │   └── tv-filters/              ← Component
│   │       │
│   │       ├── headphones/                  ← Folder
│   │       │   ├── headphone-page/          ← Component
│   │       │   └── headphone-filters/       ← Component
│   │       │
│   │       ├── smartwatches/                ← Folder
│   │       │   ├── smartwatch-page/         ← Component
│   │       │   └── smartwatch-filters/      ← Component
│   │       │
│   │       ├── cameras/                     ← Folder
│   │       │   ├── camera-page/             ← Component
│   │       │   └── camera-filters/          ← Component
│   │       │
│   │       └── accessories/                 ← Folder
│   │           ├── accessory-page/          ← Component
│   │           └── accessory-filters/       ← Component
│   │
│   ├── services/                            ← Folder
│   │   ├── auth.service.ts
│   │   ├── product.service.ts
│   │   ├── cart.service.ts
│   │   ├── order.service.ts
│   │   ├── mobile.service.ts
│   │   ├── laptop.service.ts
│   │   ├── tv.service.ts
│   │   ├── headphone.service.ts
│   │   ├── smartwatch.service.ts
│   │   ├── camera.service.ts
│   │   └── accessory.service.ts
│   │
│   ├── app.routes.ts
│   ├── app.config.ts
│   ├── app.ts
│   ├── app.html
│   └── app.css
│
├── assets/                                  ← Folder
│   │
│   ├── images/
│   │   ├── banners/
│   │   ├── mobiles/
│   │   ├── laptops/
│   │   ├── tvs/
│   │   ├── headphones/
│   │   ├── smartwatches/
│   │   ├── cameras/
│   │   ├── accessories/
│   │   ├── logos/
│   │   └── icons/
│   │
│   └── data/
│       ├── mobiles.json
│       ├── laptops.json
│       ├── tvs.json
│       ├── headphones.json
│       ├── smartwatches.json
│       ├── cameras.json
│       ├── accessories.json
│       └── products.json
│
├── styles.css
├── index.html
└── main.ts



<!-- 
app.route.ts  ...
header
footer(new)
home
login
signup
mobiles
laptops  
tvs
watches
--- done ---
next?


-->