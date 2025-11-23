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
          You&apos;ll be able to track:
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

