import Head from 'next/head';
import Header from '../components/layout/Header';
import { useRouter } from 'next/router';
import { FaCheckCircle } from 'react-icons/fa';

export default function OrderSuccess() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Order Success | E-Shop</title>
        <meta name="description" content="Your order was successful" />
      </Head>

      <Header />

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-green-100 text-green-800 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle size={48} />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Order Confirmed!</h1>
          <p className="text-gray-600 mb-8 text-lg">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
          
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 text-left">
            <h2 className="text-xl font-bold mb-4">Order Details</h2>
            <p className="mb-2"><span className="font-semibold">Order Number:</span> #{Math.floor(100000 + Math.random() * 900000)}</p>
            <p className="mb-2"><span className="font-semibold">Estimated Delivery:</span> {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
            <p><span className="font-semibold">Status:</span> Processing</p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => router.push('/')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => router.push('/orders')}
              className="bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition duration-300"
            >
              View My Orders
            </button>
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 E-Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}