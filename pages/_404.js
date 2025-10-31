import React from 'react';
import Link from 'next/link';
import { FaHome } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-8">
      <div className="bg-yellow-100 text-yellow-700 p-8 rounded-full mb-6 border-2 border-yellow-400">
        <span className="text-6xl font-bold">404</span>
      </div>
      <h1 className="text-4xl font-bold text-black mb-4">Page Not Found</h1>
      <p className="text-gray-600 mb-8 text-lg">
        Sorry, we couldn't find the page you're looking for.
      </p>
      <Link
        href="/"
        className="bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition duration-300 flex items-center font-semibold"
      >
        <FaHome className="mr-2" />
        Back to Home
      </Link>
    </div>
  );
}