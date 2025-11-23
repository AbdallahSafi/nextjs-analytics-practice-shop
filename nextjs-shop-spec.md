# Next.js Analytics Practice Shop – Complete Build Instructions

This document contains all instructions needed to build a small demo e‑commerce application with Next.js (App Router) designed as a playground for web analytics instrumentation (GTM + GA4). The app ships **with no analytics code** – all tracking will be added manually later for hands‑on learning.

---

## Overview

**Purpose:** A realistic multi‑page Next.js application with user interactions (page views, product browsing, cart management, checkout) that can serve as a sandbox for practicing Google Tag Manager and Google Analytics 4 implementation.

**What's included:**
- Home page with hero and navigation.
- Products listing page with grid display.
- Dynamic product detail pages.
- Client‑side shopping cart with React Context.
- Checkout form and order confirmation page.
- About page.
- Fully working navigation and cart state.

**What's NOT included:**
- Zero analytics scripts (GA4, gtag.js, GTM).
- Zero measurement IDs or event tracking code.
- I will add GTM and GA4 myself later.

---

## Tech Stack

- **Framework:** Next.js (App Router) with TypeScript  
- **Styling:** Tailwind CSS (recommended) or CSS Modules  
- **State management:** React Context for cart  
- **Hosting:** Vercel (free tier)  
- **Package manager:** npm or pnpm (pick one and use consistently)

---

## Prerequisites

Ensure you have installed:
- Node.js (v18 or v20 recommended)
- npm or pnpm
- Git (for version control)
- A code editor (VS Code with Cursor AI recommended)

---

## Project Initialization

### Step 1: Create a new Next.js project

```bash
npx create-next-app@latest nextjs-analytics-shop --typescript --tailwind --app --eslint
```

Or with pnpm:
```bash
pnpm create next-app nextjs-analytics-shop --typescript --tailwind --app --eslint
```

When prompted:
- **TypeScript?** Yes
- **ESLint?** Yes
- **Tailwind CSS?** Yes (or choose "No" if you prefer CSS Modules)
- **Use `src/` directory?** No (keep files in root `app/` directory)
- **App Router?** Yes
- **Import alias?** Default (`@/*`) is fine

### Step 2: Navigate to the project

```bash
cd nextjs-analytics-shop
```

### Step 3: Install dependencies

```bash
npm install
# or
pnpm install
```

### Step 4: Verify the setup

```bash
npm run dev
# or
pnpm dev
```

Visit `http://localhost:3000` to confirm the default Next.js page loads. Press `Ctrl+C` to stop the server.

---

## File Structure

Create and organize the project as follows:

```
nextjs-analytics-shop/
├── app/
│   ├── layout.tsx                 # Root layout with header, nav, footer
│   ├── page.tsx                   # Home page
│   ├── about/
│   │   └── page.tsx               # About page
│   ├── products/
│   │   ├── page.tsx               # Products list
│   │   └── [id]/
│   │       └── page.tsx           # Product detail (dynamic)
│   ├── cart/
│   │   └── page.tsx               # Shopping cart
│   ├── checkout/
│   │   └── page.tsx               # Checkout form
│   ├── thank-you/
│   │   └── page.tsx               # Order confirmation
│   ├── context/
│   │   └── CartContext.tsx        # Cart state management
│   ├── data/
│   │   └── products.ts            # Product data
│   ├── components/
│   │   ├── Header.tsx             # Navigation header
│   │   ├── Footer.tsx             # Footer
│   │   ├── ProductCard.tsx        # Product card component
│   │   └── CartSummary.tsx        # Cart summary component
│   └── globals.css                # Global Tailwind styles
├── public/                        # Static assets (if needed)
├── package.json
├── next.config.js (or .mjs)
├── tsconfig.json
└── README.md
```

---

## Implementation Details

### 1. Product Data (`app/data/products.ts`)

Create the shared product data source:

```typescript
export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 79.99,
    category: 'Electronics',
    description: 'High-quality wireless headphones with noise cancellation.',
    image: 'https://via.placeholder.com/300x300?text=Wireless+Headphones',
  },
  {
    id: '2',
    name: 'Laptop Stand',
    price: 39.99,
    category: 'Office',
    description: 'Adjustable aluminum laptop stand for ergonomic workspace.',
    image: 'https://via.placeholder.com/300x300?text=Laptop+Stand',
  },
  {
    id: '3',
    name: 'USB-C Hub',
    price: 49.99,
    category: 'Electronics',
    description: '7-in-1 USB-C hub with multiple connectivity options.',
    image: 'https://via.placeholder.com/300x300?text=USB-C+Hub',
  },
  {
    id: '4',
    name: 'Mechanical Keyboard',
    price: 129.99,
    category: 'Electronics',
    description: 'RGB mechanical keyboard with Cherry MX switches.',
    image: 'https://via.placeholder.com/300x300?text=Mechanical+Keyboard',
  },
  {
    id: '5',
    name: 'Mouse Pad',
    price: 24.99,
    category: 'Office',
    description: 'Premium quality mouse pad with non-slip base.',
    image: 'https://via.placeholder.com/300x300?text=Mouse+Pad',
  },
  {
    id: '6',
    name: 'Monitor Light Bar',
    price: 69.99,
    category: 'Office',
    description: 'Smart monitor light bar to reduce eye strain.',
    image: 'https://via.placeholder.com/300x300?text=Monitor+Light+Bar',
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
```

### 2. Cart Context (`app/context/CartContext.tsx`)

Create the cart state management:

```typescript
'use client';

import React, { createContext, useContext, useState } from 'react';
import { Product } from '@/app/data/products';

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
    } else {
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
```

### 3. Root Layout (`app/layout.tsx`)

Set up the main layout with navigation and cart provider:

```typescript
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { CartProvider } from '@/app/context/CartContext';

export const metadata: Metadata = {
  title: 'Analytics Practice Shop',
  description: 'A demo shop for practicing web analytics with GTM and GA4',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <header className="bg-blue-600 text-white shadow-md">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
              <div className="text-2xl font-bold">
                <Link href="/">Shop</Link>
              </div>
              <div className="flex gap-6">
                <Link href="/" className="hover:underline">
                  Home
                </Link>
                <Link href="/products" className="hover:underline">
                  Products
                </Link>
                <Link href="/about" className="hover:underline">
                  About
                </Link>
                <Link href="/cart" className="hover:underline">
                  Cart
                </Link>
              </div>
            </nav>
          </header>

          <main className="max-w-7xl mx-auto px-4 py-8 min-h-[70vh]">
            {children}
          </main>

          <footer className="bg-gray-800 text-white text-center py-6 mt-12">
            <p>&copy; 2025 Analytics Practice Shop. Built with Next.js.</p>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
```

### 4. Header Component (`app/components/Header.tsx`)

Optional: Extract header to a separate component for cleaner code:

```typescript
'use client';

import Link from 'next/link';
import { useCart } from '@/app/context/CartContext';

export function Header() {
  const { items } = useCart();

  return (
    <header className="bg-blue-600 text-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          <Link href="/">Shop</Link>
        </div>
        <div className="flex gap-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/products" className="hover:underline">
            Products
          </Link>
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <Link href="/cart" className="hover:underline">
            Cart {items.length > 0 && `(${items.length})`}
          </Link>
        </div>
      </nav>
    </header>
  );
}
```

### 5. Home Page (`app/page.tsx`)

Create a welcoming home page with a call-to-action:

```typescript
import Link from 'next/link';

export default function Home() {
  return (
    <div className="text-center">
      <div className="mb-12">
        <h1 className="text-5xl font-bold mb-4">Analytics Practice Shop</h1>
        <p className="text-xl text-gray-600 mb-8">
          A demo e-commerce store built to practice web analytics with Google Tag
          Manager and Google Analytics 4.
        </p>
        <Link
          href="/products"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-bold text-lg"
        >
          View Products
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-bold mb-2">📊 Track Page Views</h3>
          <p className="text-gray-600">Learn how to track user page views across the shop.</p>
        </div>
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-bold mb-2">🛒 Monitor Cart Actions</h3>
          <p className="text-gray-600">Practice tracking cart additions, removals, and updates.</p>
        </div>
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-bold mb-2">💳 Measure Conversions</h3>
          <p className="text-gray-600">Track the complete checkout and purchase funnel.</p>
        </div>
      </div>
    </div>
  );
}
```

### 6. Products List Page (`app/products/page.tsx`)

Create the products listing page:

```typescript
'use client';

import Link from 'next/link';
import { products } from '@/app/data/products';
import { useCart } from '@/app/context/CartContext';

export default function ProductsPage() {
  const { addItem } = useCart();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <p className="text-sm text-gray-500 mb-1">{product.category}</p>
              <h2 className="text-xl font-bold mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
                <div className="flex gap-2">
                  <Link
                    href={`/products/${product.id}`}
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    Details
                  </Link>
                  <button
                    onClick={() => addItem(product)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### 7. Product Detail Page (`app/products/[id]/page.tsx`)

Create dynamic product detail pages:

```typescript
'use client';

import Link from 'next/link';
import { getProductById } from '@/app/data/products';
import { useCart } from '@/app/context/CartContext';
import { notFound } from 'next/navigation';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  const { addItem } = useCart();

  if (!product) {
    notFound();
  }

  return (
    <div>
      <Link href="/products" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img src={product.image} alt={product.name} className="w-full rounded-lg" />
        </div>
        <div>
          <p className="text-sm text-gray-500 mb-2">{product.category}</p>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-3xl font-bold text-blue-600 mb-6">${product.price.toFixed(2)}</p>
          <p className="text-gray-600 text-lg mb-8">{product.description}</p>

          <button
            onClick={() => addItem(product)}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-bold text-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
```

### 8. Cart Page (`app/cart/page.tsx`)

Create the shopping cart page:

```typescript
'use client';

import Link from 'next/link';
import { useCart } from '@/app/context/CartContext';

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-6">Start shopping to add items to your cart.</p>
        <Link href="/products" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="overflow-x-auto mb-8">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Product</th>
              <th className="text-left py-2">Price</th>
              <th className="text-left py-2">Quantity</th>
              <th className="text-left py-2">Subtotal</th>
              <th className="text-left py-2"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.product.id} className="border-b">
                <td className="py-4">{item.product.name}</td>
                <td className="py-4">${item.product.price.toFixed(2)}</td>
                <td className="py-4">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item.product.id, parseInt(e.target.value, 10))
                    }
                    className="w-16 border rounded px-2 py-1"
                  />
                </td>
                <td className="py-4">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </td>
                <td className="py-4">
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-right mb-8">
        <p className="text-2xl font-bold">Total: ${total.toFixed(2)}</p>
      </div>

      <div className="flex gap-4 justify-end">
        <Link
          href="/products"
          className="px-6 py-3 border rounded hover:bg-gray-100"
        >
          Continue Shopping
        </Link>
        <Link
          href="/checkout"
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
```

### 9. Checkout Page (`app/checkout/page.tsx`)

Create the checkout form page:

```typescript
'use client';

import { useRouter } from 'next/navigation';
import { useCart } from '@/app/context/CartContext';
import { useState } from 'react';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    paymentMethod: 'credit-card',
  });

  if (items.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Checkout</h1>
        <p className="text-gray-600">Your cart is empty. Add items before checking out.</p>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate order placement
    clearCart();
    router.push('/thank-you');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Shipping Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows={4}
              className="w-full border rounded px-3 py-2"
              placeholder="123 Main St, City, Country"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Payment Method</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            >
              <option value="credit-card">Credit Card</option>
              <option value="paypal">PayPal</option>
              <option value="apple-pay">Apple Pay</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 font-bold text-lg"
          >
            Place Order
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
        <div className="border rounded-lg p-4 space-y-4">
          {items.map((item) => (
            <div key={item.product.id} className="flex justify-between">
              <span>
                {item.product.name} x {item.quantity}
              </span>
              <span>${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### 10. Thank You Page (`app/thank-you/page.tsx`)

Create the order confirmation page:

```typescript
import Link from 'next/link';

export default function ThankYouPage() {
  return (
    <div className="text-center">
      <div className="mb-8">
        <div className="text-6xl mb-4">✓</div>
        <h1 className="text-4xl font-bold mb-4">Thank You for Your Order</h1>
        <p className="text-xl text-gray-600 mb-2">Your order has been received.</p>
        <p className="text-gray-600 mb-8">A confirmation email has been sent to your inbox.</p>
      </div>

      <div className="space-y-4">
        <Link
          href="/products"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 mx-2"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="inline-block bg-gray-600 text-white px-6 py-3 rounded hover:bg-gray-700 mx-2"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
```

### 11. About Page (`app/about/page.tsx`)

Create an informational about page:

```typescript
export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">About This Shop</h1>
      
      <div className="space-y-4 text-lg text-gray-700">
        <p>
          Welcome to Analytics Practice Shop! This is a demo e-commerce application
          built specifically for learning and practicing web analytics instrumentation.
        </p>

        <p>
          The purpose of this shop is to provide a realistic environment where you can
          practice implementing Google Tag Manager (GTM) and Google Analytics 4 (GA4) tracking.
          You'll be able to track:
        </p>

        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Page views across different sections</li>
          <li>Product browsing and viewing behavior</li>
          <li>Shopping cart interactions (add, remove, update)</li>
          <li>Checkout funnel progression</li>
          <li>Purchase completion events</li>
        </ul>

        <p>
          Currently, this application contains no analytics code. You will add GTM and GA4
          tracking yourself as part of your learning journey. This hands-on approach will
          deepen your understanding of how web analytics work in real applications.
        </p>

        <p className="font-bold">
          Good luck with your analytics learning! 🎯
        </p>
      </div>
    </div>
  );
}
```

---

## Styling Setup

If using Tailwind CSS, ensure `app/globals.css` includes the standard Tailwind directives:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f9fafb;
  color: #1f2937;
}
```

---

## Running the Application

### Development

```bash
npm run dev
```

or with pnpm:

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`.

### Build for Production

```bash
npm run build
npm start
```

or with pnpm:

```bash
pnpm build
pnpm start
```

---

## Deployment to Vercel

### Prerequisites

- GitHub account (free)
- Vercel account (free, sign up at vercel.com)

### Steps

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Analytics Practice Shop"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/nextjs-analytics-shop.git
   git push -u origin main
   ```

2. **Import project in Vercel:**
   - Go to vercel.com/new
   - Click "Import Git Repository"
   - Paste your GitHub repository URL
   - Click "Import"

3. **Configure build settings:**
   - Framework: Next.js (auto-detected)
   - Build command: `npm run build` (default)
   - Output directory: `.next` (default)
   - Leave environment variables empty

4. **Deploy:**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at a Vercel-provided URL

### Making updates

Simply push changes to your main branch on GitHub, and Vercel will automatically rebuild and deploy.

---

## Important Notes

### No Analytics Code

This project intentionally ships with **zero analytics instrumentation**:

- ❌ No `<script>` tags for GA4 or gtag.js
- ❌ No Google Tag Manager container code
- ❌ No measurement IDs or event tracking
- ❌ No dataLayer

### When You're Ready to Add Analytics

Once you want to add GTM and GA4 (after hands-on learning):

1. **Add GTM script** to `app/layout.tsx` using `next/script` or `@next/third-parties`
2. **Create GTM container** in the GTM UI (tagmanager.google.com)
3. **Configure GA4 tag** inside GTM with your GA4 Measurement ID
4. **Create tracking triggers** for page views, clicks, and form submissions
5. **Test** using GTM Preview and GA4 DebugView

---

## Next Steps After Building

1. Deploy the app to Vercel
2. Test all pages and cart functionality
3. Generate a GTM container ID
4. Add GTM script to the layout
5. Practice creating GA4 events and tracking user interactions
6. Monitor data in GA4 real-time reports

---

## Support & Resources

- Next.js Docs: https://nextjs.org/docs
- Vercel Deployment: https://vercel.com/docs
- Google Tag Manager: https://tagmanager.google.com
- Google Analytics 4: https://analytics.google.com

---

## Version Info

- Next.js: 14+ (App Router)
- TypeScript: 4.9+
- Tailwind CSS: 3.x (optional, can use CSS Modules instead)
- Node.js: 18 or 20+

Happy coding and analytics learning! 🚀
