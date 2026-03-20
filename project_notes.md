# E-Commerce Project Notes

This document explains the architecture and logic behind the Premium E-commerce single-page application (SPA).

## 1. HTML (`index.html`) - The Skeleton
The HTML file provides the structural foundation of the application.

*   **`<nav class="premium-nav">`:** The main header that holds the brand name ("LUMIÈRE").
*   **`<section class="nav-section">`:** A sticky, floating navigation bar that allows the user to switch between "Products", "Product Details", and "Summary Details" without reloading the page. It uses `onclick="showSection(...)"` to trigger JavaScript functions instead of traditional anchor links.
*   **`<main class="container">`:** The core content area containing three distinct `<section>` tags:
    *   **`#products`:** Displays the grid of available items. Empty by default; populated dynamically by JS.
    *   **`#details`:** Houses the shopping cart (Accordion container).
    *   **`#summary`:** The checkout pane calculating the final subtotal, tax, and total values.
*   **`<div id="toast">`:** A hidden notification element that slides up temporarily whenever an item is added to the cart or updated.

---

## 2. CSS (`style.css`) - The Aesthetic
The CSS file drives the premium, minimalist visual experience and manages responsive behavior.

*   **CSS Variables (`:root`)**: Centrally stores all color hex codes (e.g., `--bg-offwhite`, `--accent-dark`) to ensure visual consistency and make future theme changes easy.
*   **`.nav-section` (Glassmorphism)**: Uses `position: sticky` to follow the user as they scroll. The `backdrop-filter: blur(15px)` property gives it a modern, frosted-glass "premium" appearance.
*   **`.tab-section`**: Elements with this class act as pages in our Single Page App (SPA). CSS controls their visibility (`display: none` vs `display: block`) based on which tab is active.
*   **`.products-grid` (CSS Grid)**: Uses `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))` to automatically create a fluid, responsive layout that scales perfectly on mobile devices, tablets, and wide desktop screens.
*   **Animations (`@keyframes fadeIn`)**: Applied to the main container whenever a new tab is clicked, providing a smooth user experience.

---

## 3. JavaScript (`script.js`) - The Engine
The JS file controls all dynamic data, mathematical calculations, and user interactions.

### Data & State
*   **`products` Array**: An array of objects representing the database. Each object contains an `item id`, `name`, `price`, `category`, and `image` URL.
*   **`cart` Object**: Acts as the user's shopping bag. It stores data using Key-Value pairs where the Key is the `product.id` and the Value is the standard `quantity` picked by the user.

### Core Functions
*   **`showSection(sectionId, event)`**: Handles the SPA navigation. It loops through all sections, applies `display: none;`, and then applies `display: block;` exclusively to the one the user clicked.
*   **`renderProducts()`**: Loops through the `products` array and injects raw HTML into the `#productsGrid` element to draw the cards.
*   **`addToCart(productId)`**: Reads the quantity input from the specific product card, updates the `cart` state object, triggers the Toast notification, and tells the UI to update.
*   **`updateCartUI()`**: The most complex function. It does several things:
    1. Synchronizes the quantity numbers back to the product cards.
    2. Updates the little red cart badge in the navigation bar.
    3. Groups the cart items by their generic `category` (e.g., "Electronics", "Kitchen") to build the Accordion layout.
    4. Calculates the `subtotal` by iterating over the items in the cart.
*   **`updateQuantity(productId, change)`**: Called when the user clicks the `+` or `-` buttons inside the specific cart item layout to adjust amounts on the fly.
*   **`updateBilling(subtotal)`**: Calculates the math. It takes the subtotal, multiples by a strict 8% tax rate (`0.08`), formulates the final `Total`, and pushes those values (formatted with the `₹` symbol) directly into the Summary HTML elements. It also disables the Checkout button if the total is zero.
