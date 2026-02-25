# CartAdd - Grocery Shopping App

A modern, feature-rich grocery shopping application built with React.

## Features

### 🎨 User Interface
- Clean and intuitive design with seamless navigation
- Responsive layout for all devices
- Modern gradient themes and smooth animations

### 🛍️ Product Management
- Browse products with search and category filters
- Add, modify, or delete products (Manage page)
- Add products to cart or wishlist
- View product details with stock information

### 📦 Order Processing
- Shopping cart with quantity management
- Checkout with delivery date and time selection
- Multiple payment methods (Card, COD, UPI)
- Order summary and confirmation

### 👤 User Authentication
- Login and registration system
- User profile management
- Personalized order history
- Secure session management

### 🔔 Real-time Updates
- Toast notifications for all actions
- Order status updates (Processing → Shipped → Delivered)
- Live cart and wishlist counters
- Instant feedback on user actions

## Installation

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## Project Structure

```
Frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── ProductCard.js
│   │   └── ProductCard.css
│   ├── pages/
│   │   ├── Home.js & Home.css
│   │   ├── Products.js & Products.css
│   │   ├── Cart.js & Cart.css
│   │   ├── Checkout.js & Checkout.css
│   │   ├── Auth.js & Auth.css
│   │   ├── Profile.js & Profile.css
│   │   ├── Wishlist.js & Wishlist.css
│   │   └── Manage.js & Manage.css
│   ├── context/
│   │   └── AppContext.js
│   ├── styles/
│   │   └── global.css
│   ├── App.js
│   └── index.js
└── package.json
```

## Usage

### For Customers:
1. Browse products on the Home or Products page
2. Add items to cart or wishlist
3. Login/Register to place orders
4. Checkout with delivery preferences
5. Track orders in your Profile

### For Admins:
1. Login to access the Manage page
2. Add new products with details
3. Edit existing product information
4. Delete products from inventory

## Technologies Used

- React 18
- React Router DOM (Navigation)
- React Toastify (Notifications)
- Context API (State Management)
- CSS3 (Styling)

## Features Breakdown

### Navigation
- Sticky header with cart/wishlist indicators
- Quick access to all pages
- User menu with profile and logout

### Product Features
- Search functionality
- Category filtering
- Stock tracking
- Price display

### Cart Management
- Add/remove items
- Quantity adjustment
- Real-time total calculation
- Delivery fee inclusion

### Order System
- Delivery scheduling
- Payment method selection
- Order history tracking
- Status notifications

## Future Enhancements

- Backend API integration
- Payment gateway integration
- Advanced search and filters
- Product reviews and ratings
- Recommendation engine
- Email notifications
- Order tracking map

---

Built with ❤️ using React
