'use client';

import Link from 'next/link';
import { getProductById } from '@/app/data/products';
import { useCart } from '@/app/context/CartContext';
import { notFound } from 'next/navigation';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const product = getProductById(id);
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

