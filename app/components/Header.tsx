'use client';

import Link from 'next/link';
import { useCart } from '@/app/context/CartContext';

export function Header() {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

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
            Cart {itemCount > 0 && `(${itemCount})`}
          </Link>
        </div>
      </nav>
    </header>
  );
}

