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

