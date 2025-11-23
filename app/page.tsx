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

