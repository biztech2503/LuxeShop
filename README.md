# LuxeShop - Premium E-Commerce Website

A stunning, feature-rich e-commerce website built with React, Tailwind CSS, and GSAP animations. This premium template rivals top ThemeForest templates with its modern design, smooth animations, and professional UI.

## 🌟 Features

### Core Functionality
- **Animated Hero Section** - Eye-catching hero with GSAP animations and parallax effects
- **Product Listing** - Advanced filtering by category, brand, and price range
- **Sorting Options** - Sort by price, rating, newest, and featured
- **Product Details** - Comprehensive product pages with image galleries
- **Shopping Cart** - Smooth slide-out cart panel with real-time updates
- **Wishlist** - Save favorite products for later
- **Checkout Flow** - Multi-step checkout with validation
- **User Account** - Profile management and order history
- **Search Functionality** - Real-time product search

### Premium Animations
- **GSAP Scroll-Triggered Animations** - Smooth reveals on scroll
- **Parallax Effects** - Engaging depth effects throughout
- **Hover Interactions** - Micro-interactions on all interactive elements
- **Staggered Card Animations** - Professional product card reveals
- **Smooth Transitions** - Polished page and state transitions

### Design Excellence
- **Modern UI/UX** - Clean, professional design
- **Fully Responsive** - Perfect on all devices
- **Sticky Header** - Smooth navigation experience
- **Professional Product Cards** - High-quality card designs
- **Premium Color Scheme** - Sophisticated gray/black palette
- **Custom Components** - Reusable, well-structured components

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

3. Open your browser to `http://localhost:3000`

### Build for Production
\`\`\`bash
npm run build
\`\`\`

## 📦 Project Structure

\`\`\`
src/
├── components/
│   ├── Header.jsx          # Sticky header with search
│   ├── Footer.jsx          # Footer with links
│   ├── Cart.jsx            # Slide-out cart panel
│   └── ProductCard.jsx     # Reusable product card
├── pages/
│   ├── HomePage.jsx        # Landing page with hero
│   ├── ShopPage.jsx        # Product listing with filters
│   ├── ProductPage.jsx     # Product details
│   ├── WishlistPage.jsx    # Saved products
│   ├── CheckoutPage.jsx    # Multi-step checkout
│   ├── AccountPage.jsx     # User profile
│   └── OrdersPage.jsx      # Order history
├── context/
│   ├── CartContext.jsx     # Cart state management
│   ├── WishlistContext.jsx # Wishlist state
│   └── UserContext.jsx     # User authentication
├── data/
│   └── products.js         # 22 realistic products
├── App.jsx                 # Main app component
└── main.jsx               # Entry point
\`\`\`

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
\`\`\`javascript
theme: {
  extend: {
    colors: {
      primary: { ... }
    }
  }
}
\`\`\`

### Products
Modify `src/data/products.js` to add/edit products:
\`\`\`javascript
{
  id: 1,
  name: "Product Name",
  price: 99.99,
  category: "Electronics",
  // ... more fields
}
\`\`\`

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **React Router 6** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **GSAP** - Professional animations
- **Lucide React** - Beautiful icons
- **Vite** - Lightning-fast build tool

## 📱 Features Breakdown

### Homepage
- Animated hero section with parallax
- Feature highlights
- Category cards
- Featured products
- New arrivals & trending sections
- Newsletter signup

### Shop Page
- Advanced filtering system
- Multiple sorting options
- Responsive product grid
- Mobile filter drawer
- Real-time search

### Product Page
- Image gallery with thumbnails
- Color selection
- Quantity picker
- Add to cart/wishlist
- Related products
- Tabbed content (description, features, reviews)

### Cart
- Slide-out panel animation
- Quantity adjustment
- Real-time total calculation
- Persistent storage (localStorage)

### Checkout
- 3-step process (Information → Shipping → Payment)
- Form validation
- Order summary
- Success confirmation

### Account
- Profile management
- Order history
- Wishlist access
- Authentication (mock)

## 🎯 Performance

- Optimized images with lazy loading
- Code splitting with React Router
- Minimal bundle size
- Smooth 60fps animations
- localStorage for persistence

## 📄 License

This is a premium template created for demonstration purposes.

## 🤝 Support

For questions or issues, please open an issue on the repository.

---

Built with ❤️ using React, Tailwind CSS, and GSAP
# LuxeShop
