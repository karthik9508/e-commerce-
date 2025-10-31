import Head from 'next/head';
import Header from '../components/layout/Header';
import Link from 'next/link';
import { FaLaptop, FaTshirt, FaMobile, FaHome, FaBasketballBall, FaCar, FaGamepad, FaHeart } from 'react-icons/fa';

const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Latest gadgets and devices',
    icon: <FaLaptop className="text-4xl" />,
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
    productCount: 156
  },
  {
    id: 'clothing',
    name: 'Clothing',
    description: 'Fashion for all seasons',
    icon: <FaTshirt className="text-4xl" />,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
    productCount: 342
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Complete your look',
    icon: <FaMobile className="text-4xl" />,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    productCount: 89
  },
  {
    id: 'home',
    name: 'Home & Garden',
    description: 'Transform your space',
    icon: <FaHome className="text-4xl" />,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    productCount: 234
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    description: 'Gear for adventure',
    icon: <FaBasketballBall className="text-4xl" />,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    productCount: 178
  },
  {
    id: 'automotive',
    name: 'Automotive',
    description: 'Car parts and accessories',
    icon: <FaCar className="text-4xl" />,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop',
    productCount: 124
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Level up your experience',
    icon: <FaGamepad className="text-4xl" />,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop',
    productCount: 67
  },
  {
    id: 'beauty',
    name: 'Beauty & Health',
    description: 'Look and feel your best',
    icon: <FaHeart className="text-4xl" />,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop',
    productCount: 203
  }
];

export default function Categories() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Categories | E-Shop</title>
        <meta name="description" content="Browse our product categories" />
      </Head>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-black text-yellow-400 py-16 border-b-2 border-yellow-400">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop by Category</h1>
            <p className="text-xl mb-8">Find exactly what you're looking for</p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.id}`}
                  className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-yellow-400 hover:border-yellow-500"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300">
                        {category.icon}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-black mb-2 group-hover:text-yellow-600 transition-colors duration-300">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mb-3">{category.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-yellow-600 font-semibold">
                        {category.productCount} Products
                      </span>
                      <span className="text-yellow-400 group-hover:text-yellow-600 transition-colors duration-300">
                        Shop Now →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-black">Popular This Week</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.slice(0, 3).map((category) => (
                <div key={category.id} className="text-center">
                  <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-yellow-400">
                    <div className="text-yellow-600 text-2xl">
                      {category.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-black">{category.name}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <Link
                    href={`/category/${category.id}`}
                    className="bg-yellow-400 text-black px-6 py-2 rounded-full hover:bg-yellow-300 transition-colors font-semibold"
                  >
                    Explore
                  </Link>
                </div>
              ))}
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