# Angular Test

Angular e-commerce test project.

## Requirements
Create a simple front-end, e-commerce application. Use the Angular framework to complete the task.

Fetch the list of products using the following endpoint which has already been prepared:

https://cas5-0-urlprotect.trendmicro.com:443/wis/clicktime/v1/query?url=https%3a%2f%2f63c10327716562671870f959.mockapi.io%2fproducts&umid=edab3d48-7a50-4ca6-b6c9-9362af456f60&auth=3bd1ed0ea25e030aebac2180cda48b2d7a1ccc30-bf53e959aa381ef3b79ace2237ee4d9545bb0e5b

Acceptance criteria for your application:

AC01: Create two different pages /products and /cart

AC02: The Product page lists all products and their information, and enables adding each individual product to cart in various amounts, with respect to minOrderAmount.

AC02.a: When product is added to cart its available amount should be decremented by the amount added. Adding more than the total amount should not be possible.

AC03: Cart page displays the products added to the cart: total amount currently added, total price.

Additional:
Clear readme, Responsiveness, clean reusable code, Testing

### Requirements gaps

#### Browser support

No specific requirement. Leave it as the angular default "ES2022" for modern browser.

#### Device size

No specific requirement. Out of scope edge cases smartwatch, projector etc.

#### Accessibility

No specific requirement. Out of scope.

#### Internationalization

No specific requirement. Out of scope.

#### Authorization

No specific requirement. Out of scope.

#### Saving user state

No specific requirement. Handled only in memory.

#### Performance

No specific requirement. Out of scope further optimalization such as lazy loading, rendering, component defer, bundle size optimalization etc..

#### Payload size

No specific requirement regarding the product list lenght. Out of scope further optimalization such as paging etc..

#### Currency

No specific requirement regarding the currency. Handled as the maximum decimals is two.

#### Backend API

No specific requirement. Handled as owned API so no need further optimalization such as schema validation, data transform layer.

## Design choices

### Folder structure

Angular starter type-based folder structure. No need additional modularization, barrels, absolute paths.

### Data flow strategy

Push-based reactive data storage. No need more complex state managment but leverages the rxjs.

### Styling

Tailwind (functional CSS). Keep the flexibility in component level (no predefined component), but provide reusable design templates. 

### Testing strategy

Business logic should be tested by component test (services, 1 component example). End to end workflow covered by manual testing.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```
