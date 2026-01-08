# LuxeShop - Setup & Customization Guide

## 🚀 Quick Start

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
luxeshop/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Cart.jsx
│   │   └── ProductCard.jsx
│   ├── pages/            # Page components
│   │   ├── HomePage.jsx
│   │   ├── ShopPage.jsx
│   │   ├── ProductPage.jsx
│   │   ├── WishlistPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── AccountPage.jsx
│   │   └── OrdersPage.jsx
│   ├── context/          # State management
│   │   ├── CartContext.jsx
│   │   ├── WishlistContext.jsx
│   │   └── UserContext.jsx
│   ├── data/            # Mock data
│   │   └── products.js
│   ├── App.jsx          # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Customization Guide

### 1. Changing Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#fef2f2',
        100: '#fee2e2',
        // ... customize your brand colors
        900: '#7f1d1d',
      },
    },
  },
}
```

Update button styles in `src/index.css`:

```css
.btn-primary {
  @apply bg-your-color text-white ...;
}
```

### 2. Adding/Editing Products

Edit `src/data/products.js`:

```javascript
{
  id: 23,
  name: "Your Product Name",
  slug: "your-product-slug",
  price: 99.99,
  originalPrice: 129.99, // optional for sale items
  category: "Electronics",
  subCategory: "Audio",
  brand: "YourBrand",
  rating: 4.8,
  reviews: 150,
  description: "Detailed product description",
  features: [
    "Feature 1",
    "Feature 2",
    "Feature 3"
  ],
  images: [
    "https://your-image-url-1.jpg",
    "https://your-image-url-2.jpg",
    "https://your-image-url-3.jpg"
  ],
  stock: 50,
  colors: ["Black", "White", "Blue"],
  tags: ["new", "featured"] // optional: new, featured, trending, bestseller
}
```

### 3. Customizing Logo

Replace the logo in `src/components/Header.jsx`:

```jsx
<Link to="/" className="flex items-center space-x-2">
  <img src="/your-logo.png" alt="Logo" className="h-10" />
  <span className="text-2xl font-bold">YourBrand</span>
</Link>
```

### 4. Adjusting Animations

GSAP animations are in page components. Example in `HomePage.jsx`:

```javascript
// Change animation speed
gsap.from('.hero-title', {
  y: 100,
  opacity: 0,
  duration: 1.5, // Change this
  ease: 'power4.out',
});

// Change stagger timing
gsap.from('.product-card', {
  y: 80,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2, // Change this
  ease: 'power3.out',
});
```

### 5. Modifying Categories

Update categories in `src/data/products.js`:

```javascript
export const categories = [
  { name: "All Products", slug: "all", count: 22 },
  { name: "Your Category", slug: "your-category", count: 5 },
  // ... add more categories
];
```

Update category cards in `HomePage.jsx`:

```javascript
{[
  { name: 'Your Category', image: 'your-image-url', slug: 'your-slug' },
  // ... more categories
].map((category) => (
  // category card JSX
))}
```

### 6. Changing Font

Update `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

Update `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Your Font', 'system-ui', 'sans-serif'],
},
```

### 7. Hero Section Customization

Edit `HomePage.jsx`:

```jsx
<h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
  Your Custom
  <span className="block bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500 bg-clip-text text-transparent">
    Headline Here
  </span>
</h1>
<p className="text-xl text-gray-600 mb-8">
  Your custom subheading text
</p>
```

Replace hero image:

```jsx
<img
  src="your-hero-image-url.jpg"
  alt="Hero"
  className="rounded-2xl shadow-2xl"
/>
```

### 8. Footer Customization

Edit `src/components/Footer.jsx`:

```jsx
// Change brand info
<div>
  <h3>Your Brand</h3>
  <p>Your description</p>
</div>

// Update social links
<a href="https://facebook.com/yourpage">
  <Facebook className="w-5 h-5" />
</a>
```

### 9. Adding New Pages

1. Create new page component:
```jsx
// src/pages/YourPage.jsx
const YourPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20">
      {/* Your content */}
    </div>
  );
};
export default YourPage;
```

2. Add route in `App.jsx`:
```jsx
<Route path="/your-page" element={<YourPage />} />
```

3. Add navigation link in `Header.jsx`:
```jsx
<Link to="/your-page">Your Page</Link>
```

### 10. Configuring Checkout

Edit shipping and tax rates in `CheckoutPage.jsx`:

```javascript
const shipping = cartTotal > 100 ? 0 : 14.99; // Free shipping threshold
const tax = cartTotal * 0.10; // Tax rate (10%)
```

## 🔧 Advanced Customization

### Custom Animations

Add new GSAP animations:

```javascript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  gsap.from('.your-element', {
    scrollTrigger: {
      trigger: '.your-element',
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 1,
  });
}, []);
```

### Custom Filters

Add new filter in `ShopPage.jsx`:

```javascript
const [yourFilter, setYourFilter] = useState('all');

// In filtering logic
if (yourFilter !== 'all') {
  filtered = filtered.filter(p => p.yourProperty === yourFilter);
}
```

### API Integration

Replace mock data with API calls:

```javascript
// In context or component
useEffect(() => {
  fetch('https://your-api.com/products')
    .then(res => res.json())
    .then(data => setProducts(data));
}, []);
```

## 🎯 Performance Optimization

### Image Optimization
- Use WebP format for images
- Implement lazy loading
- Use appropriate image sizes

### Code Splitting
Already implemented via React Router's dynamic imports.

### Build Optimization
```bash
npm run build
```

The production build is optimized with:
- Minification
- Tree shaking
- Code splitting
- Asset optimization

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop 'dist' folder to Netlify
```

### Traditional Hosting
```bash
npm run build
# Upload 'dist' folder to your server
```

## 📝 Environment Variables

Create `.env` file for API keys:

```env
VITE_API_URL=https://your-api.com
VITE_STRIPE_KEY=your_stripe_key
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 🐛 Troubleshooting

### Animations Not Working
- Ensure GSAP is imported
- Check ScrollTrigger registration
- Verify element selectors

### Cart Not Persisting
- Check localStorage permissions
- Verify CartContext is wrapping App
- Check browser console for errors

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [GSAP Documentation](https://greensock.com/docs/)
- [Vite Guide](https://vitejs.dev)

## 🎉 You're Ready!

Your premium e-commerce website is now set up and ready for customization. Enjoy building your store!
