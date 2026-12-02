# Paradise Nursery — Houseplant Shopping Application

**Paradise Nursery** (`e-plantShopping`) is a front-end e-commerce web application built with **React**, **Redux Toolkit**, and **Vite** that allows users to browse curated houseplants by category and manage items in an interactive shopping cart.

- **Repository**: https://github.com/fali75/paradise-nursery
- **Live Demo (GitHub Pages)**: https://fali75.github.io/paradise-nursery/

## Features

- **Landing Page (`App.jsx`, `App.css`, `AboutUs.jsx`)**:
  - Full-screen botanical nursery background image with overlay styling.
  - Company name (**Paradise Nursery**), tagline, and detailed **About Us** overview.
  - **Get Started** button navigating directly to the houseplant catalog.
- **Product Listing Page (`ProductList.jsx`)**:
  - 18 unique houseplants organized into 3 categories (**Air Purifying Plants**, **Aromatic Fragrant Plants**, and **Low Maintenance Plants**) with 6 plants per category.
  - Each plant card displays a thumbnail image, plant name, description, price, and an **Add to Cart** button.
  - Clicking **Add to Cart** adds the plant to the Redux store, disables the button (`Added to Cart`), and updates the dynamic cart counter in the navbar.
  - Persistent navigation bar across Product Listing and Cart views with links to **Home**, **Plants**, and **Cart**.
- **Shopping Cart Page (`CartItem.jsx`, `CartSlice.jsx`, `store.js`)**:
  - Displays total number of plants in the cart and total cart cost.
  - Shows each cart item's thumbnail, name, unit price, quantity controls (`+` / `-`), subtotal, and **Delete** button.
  - Includes **Continue Shopping** (returns to the plant catalog) and **Checkout** (displays a "Coming Soon" notice).

## Project Structure

```text
src/
├── AboutUs.jsx        # Company mission and background section
├── AboutUs.css
├── App.jsx            # Landing page with background, title, Get Started button
├── App.css            # Landing page and background image styling
├── CartItem.jsx       # Shopping cart view with quantity controls and totals
├── CartItem.css
├── CartSlice.jsx      # Redux Toolkit slice (addItem, removeItem, updateQuantity)
├── ProductList.jsx    # Houseplant catalog grouped into 3 categories + navbar
├── ProductList.css
├── store.js           # Redux store configuration
└── main.jsx           # Application entry point with Redux Provider
```

## Getting Started

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```
