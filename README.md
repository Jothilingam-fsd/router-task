# React Add to Cart with Routing

## Project Description

This React application showcases a simple e-commerce style product listing and cart functionality using React Router for navigation. It fetches products from the Fake Store API and allows users to add/remove products from a cart, adjust quantities, and view a dynamically calculated total price with a 10% discount applied. The UI is styled with Tailwind CSS for a clean and responsive design.

---

## Features

- Product listing fetched from [Fake Store API](https://fakestoreapi.com/products)
- Responsive grid display of products with image, title, price, and description
- Add to Cart / Remove from Cart toggle button for each product
- Cart page displaying all added items with quantity controls (increment/decrement)
- Per-item total price and overall subtotal, discount, and final total calculation
- Dynamic updates of cart state and prices when modifying quantities or removing items
- Routing between product page (`/`) and cart page (`/cart`) with a navigation bar
- Accessible and semantic HTML with proper ARIA attributes
- Loading and error handling for product fetching
- Fully responsive design using Tailwind CSS

---

## Prerequisites

- Node.js >= 16.x (Recommended latest LTS)
- npm >= 8.x or yarn >= 1.x (depending on your package manager preference)
- Internet connection (to fetch products from Fake Store API and CDN dependencies)

---

## Installation

1. Clone the repository:

    git clone https://github.com/yourusername/react-add-to-cart-router.git

2. Navigate into the project directory:

    cd react-add-to-cart-router

3. Install dependencies:

    npm install

    or using yarn:

    yarn install

---

## Configuration

No additional configuration is required. The application fetches products directly from the public Fake Store API.

---

## Running the Application

Start the development server:

    npm start

or with yarn:

    yarn start

Open your browser and visit `http://localhost:3000` to view the app.

---

## Building for Production

To create an optimized production build, run:

    npm run build

or with yarn:

    yarn build

The build output will be in the `build` directory, ready for deployment.

---

## Usage Example

- On the **Products** page (`/`), browse the list of products.
- Click **Add to Cart** on any product to add it to your cart.
- Added products show a **Remove from Cart** button instead.
- Navigate to the **Cart** page (`/cart`) via the navigation bar.
- In the cart, adjust quantities with the **+** and **−** buttons.
- Remove items using the **Remove** button.
- Observe subtotal, discount, and total prices updating dynamically.
- Return to the product page to continue shopping.

---

## Troubleshooting

- **Products do not load or show an error**: Check your internet connection as the app fetches data from an external API.
- **Styles are missing or broken**: Ensure Tailwind CSS is properly installed and built. Try reinstalling dependencies and restarting the dev server.
- **Cannot navigate between pages**: Confirm you are running the app inside a browser that supports React Router and JavaScript is enabled.
- **Quantity buttons do not work or throw errors**: Make sure React and React Router dependencies are properly installed and up to date.

---

## Project Structure

