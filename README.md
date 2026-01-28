# Craving - Food Ordering Website

A modern, responsive food ordering website with a sophisticated design featuring two main pages: Home Page and Order Details Page. All prices are in Bangladeshi Taka (৳ BDT).

## Features

### Home Page
- **Navigation Bar**: Logo, menu links (Home, Menu, Cart with item count)
- **Hero Section**: Eye-catching header with search functionality
- **Search Bar**: Real-time food/restaurant search
- **Category Filters**: Quick filters for Pizza, Burger, Biryani, Drinks, and Dessert
- **Featured Food Items**: Organized by category with:
  - Food image with gradient backgrounds
  - Food name and description
  - Price display
  - "Add to Cart" and "Buy Now" buttons
- **Responsive Footer**: Company info and navigation links

### Order Details Page
- **Order Summary**: List of selected items with:
  - Food details and images
  - Quantity selector (+/-)
  - Individual item prices
  - Remove option
- **Pricing Breakdown**:
  - Subtotal calculation
  - Delivery fee (৳60)
  - Tax (5%)
  - Total price (highlighted)
- **Action Buttons**:
  - "Place Order" button
  - "Continue Shopping" button (returns to home)
- **Empty State**: Displayed when cart is empty

## Design Highlights

- **Typography**: Fraunces (serif, display) + Outfit (sans-serif, body)
- **Color Scheme**: Warm, appetite-inducing palette with orange primary color
- **Animations**: Smooth transitions, fade-ins, and micro-interactions
- **Responsive**: Fully responsive design that works on mobile, tablet, and desktop
- **Modern UI**: Clean cards, soft shadows, and contemporary layout

## Technologies Used

- HTML5
- CSS3 (with CSS Variables and Animations)
- Vanilla JavaScript
- Local Storage for cart persistence
- Google Fonts (Fraunces & Outfit)

## File Structure

```
├── index.html           # Home page
├── order-details.html   # Order details page
├── styles.css          # All styling
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## How to Use

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. **Open the website**:
   - Simply open `index.html` in your web browser
   - No server setup required!

3. **Browse and Order**:
   - Browse food items by category
   - Use the search bar to find specific items
   - Click "Add to Cart" to add items
   - Click "Buy Now" to purchase immediately
   - View cart count in navigation
   - Go to order details page to review and place order

## Features Implemented

### Cart Management
- Add items to cart
- Update quantities
- Remove items
- Cart persistence using localStorage
- Real-time cart count updates

### Category Filtering
- Filter by all categories or specific ones
- Smooth category switching
- Visual active state indicators

### Search Functionality
- Real-time search as you type
- Searches both food names and descriptions
- Auto-filters visible items

### Order Processing
- Display all cart items
- Calculate subtotal, delivery, tax, and total
- Quantity controls for each item
- Order placement with confirmation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Colors
All colors are defined as CSS variables in `styles.css`:
```css
--primary-color: #FF6B35;
--secondary-color: #2D3142;
--bg-cream: #FFF8F3;
/* etc. */
```

### Food Items
Edit the `foodItems` array in `script.js` to add/modify food items.

### Delivery Fee & Tax Rate
Modify in the `updatePricing()` function in `script.js`:
```javascript
const deliveryFee = 60; // BDT
const taxRate = 0.05; // 5%
```

### Currency
All prices are in Bangladeshi Taka (BDT). To change currency:
1. Update all price values in the `foodItems` array in `script.js`
2. Change the currency symbol (৳) in the `renderOrderItems()` and `updatePricing()` functions
3. Update the HTML price displays in `index.html`

## License

This project is open source and available for educational purposes.

## Credits

Created as a demonstration of modern web design and development practices.
