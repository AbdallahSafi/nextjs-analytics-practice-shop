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

