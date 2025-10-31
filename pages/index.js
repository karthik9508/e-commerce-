import Head from 'next/head';
import Header from '../components/layout/Header';
import Link from 'next/link';
import { FaShoppingCart, FaTag, FaTruck } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { getProducts } from '../utils/supabaseService';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const allProducts = await getProducts();
        // Get first 3 products as featured
        setFeaturedProducts(allProducts.slice(0, 3));
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Home | E-Shop</title>
        <meta name="description" content="Best online shopping experience" />
      </Head>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-black text-yellow-400 py-16 border-b-2 border-yellow-400">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to E-Shop</h1>
            <p className="text-xl mb-8">Discover amazing products at unbeatable prices</p>
            <Link href="/products" className="bg-yellow-400 text-black font-semibold py-3 px-8 rounded-full hover:bg-yellow-300 transition duration-300">
              Shop Now
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-yellow-400">
                  <FaTruck className="text-yellow-600 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
                <p>On orders over $50</p>
              </div>
              <div className="p-6">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-yellow-400">
                  <FaTag className="text-yellow-600 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
                <p>Guaranteed lowest prices</p>
              </div>
              <div className="p-6">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-yellow-400">
                  <FaShoppingCart className="text-yellow-600 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
                <p>30-day return policy</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-black">Featured Products</h2>

            {loading ? (
              <div className="text-center py-12">
                <p className="text-black">Loading products...</p>
              </div>
            ) : featuredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredProducts.map((product, index) => {
                  const dummyImages = [
                    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
                    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
                    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
                    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
                    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
                    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'
                  ];

                  return (
                    <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 border-2 border-yellow-400">
                      <div className="h-48 overflow-hidden">
                        <img
                          src={dummyImages[index % dummyImages.length]}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-semibold mb-2 text-black">{product.name}</h3>
                        <p className="text-gray-600 mb-4">{product.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-yellow-600">${product.price.toFixed(2)}</span>
                          <Link
                            href={`/product/${product.id}`}
                            className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300 transition duration-300 font-semibold"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-black">No featured products available.</p>
                <Link
                  href="/products"
                  className="mt-4 inline-block bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition duration-300 font-semibold"
                >
                  Browse All Products
                </Link>
              </div>
            )}

            <div className="text-center mt-12">
              <Link
                href="/products"
                className="bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition duration-300 font-semibold"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black text-yellow-400 py-8 border-t-2 border-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 E-Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}