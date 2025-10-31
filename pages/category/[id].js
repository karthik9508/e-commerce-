import Head from 'next/head';
import Header from '../../components/layout/Header';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaFilter, FaSort, FaShoppingCart, FaHeart } from 'react-icons/fa';
import { useCart } from '../../components/cart/CartContext';

const categoryData = {
  electronics: {
    name: 'Electronics',
    description: 'Discover the latest in technology and innovation',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=400&fit=crop'
  },
  clothing: {
    name: 'Clothing',
    description: 'Fashion-forward styles for every occasion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=400&fit=crop'
  },
  accessories: {
    name: 'Accessories',
    description: 'Complete your look with our curated accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&h=400&fit=crop'
  },
  home: {
    name: 'Home & Garden',
    description: 'Transform your living space into a sanctuary',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=400&fit=crop'
  },
  sports: {
    name: 'Sports & Outdoors',
    description: 'Gear up for your next adventure',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=400&fit=crop'
  },
  automotive: {
    name: 'Automotive',
    description: 'Everything you need for your vehicle',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&h=400&fit=crop'
  },
  gaming: {
    name: 'Gaming',
    description: 'Level up your gaming experience',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&h=400&fit=crop'
  },
  beauty: {
    name: 'Beauty & Health',
    description: 'Look and feel your best every day',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&h=400&fit=crop'
  }
};

const generateProducts = (categoryId) => {
  const productTemplates = {
    electronics: [
      { name: 'Wireless Headphones', price: 79.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop' },
      { name: 'Smartphone', price: 699.99, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop' },
      { name: 'Laptop Pro', price: 1299.99, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop' },
      { name: 'Smart Watch', price: 199.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop' },
      { name: 'Tablet', price: 449.99, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop' },
      { name: 'Bluetooth Speaker', price: 49.99, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop' }
    ],
    clothing: [
      { name: 'Classic T-Shirt', price: 24.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop' },
      { name: 'Denim Jeans', price: 79.99, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop' },
      { name: 'Summer Dress', price: 59.99, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop' },
      { name: 'Leather Jacket', price: 199.99, image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&h=300&fit=crop' },
      { name: 'Sneakers', price: 89.99, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop' },
      { name: 'Wool Sweater', price: 69.99, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop' }
    ],
    accessories: [
      { name: 'Leather Wallet', price: 39.99, image: 'https://images.unsplash.com/photo-1627123424554-390e88f58ec7?w=300&h=300&fit=crop' },
      { name: 'Sunglasses', price: 129.99, image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=300&h=300&fit=crop' },
      { name: 'Watch', price: 299.99, image: 'https://images.unsplash.com/photo-1523170335258-f5ed9442cd11?w=300&h=300&fit=crop' },
      { name: 'Backpack', price: 79.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop' },
      { name: 'Belt', price: 49.99, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop' },
      { name: 'Scarf', price: 34.99, image: 'https://images.unsplash.com/photo-1544966503-7e3c512c8c4f?w=300&h=300&fit=crop' }
    ],
    home: [
      { name: 'Modern Lamp', price: 89.99, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
      { name: 'Throw Pillows', price: 29.99, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop' },
      { name: 'Wall Art', price: 149.99, image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=300&h=300&fit=crop' },
      { name: 'Plant Pot', price: 24.99, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop' },
      { name: 'Mirror', price: 199.99, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop' },
      { name: 'Vase Set', price: 79.99, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop' }
    ]
  };

  const defaultProducts = [
    { name: 'Premium Product', price: 99.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop' },
    { name: 'Quality Item', price: 149.99, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop' },
    { name: 'Best Seller', price: 79.99, image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop' },
    { name: 'Popular Choice', price: 129.99, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop' },
    { name: 'Top Rated', price: 199.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop' },
    { name: 'New Arrival', price: 59.99, image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop' }
  ];

  const templates = productTemplates[categoryId] || defaultProducts;

  return Array.from({ length: 12 }, (_, i) => {
    const template = templates[i % templates.length];
    return {
      id: `${categoryId}-${i + 1}`,
      ...template,
      name: `${template.name} ${i + 1}`,
      price: template.price + (Math.random() * 20 - 10)
    };
  });
};

export default function CategoryPage({ query }) {
  const { id } = query;
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const generatedProducts = generateProducts(id);
      setProducts(generatedProducts);
      setLoading(false);
    };

    if (id) {
      loadProducts();
    }
  }, [id]);

  const category = categoryData[id] || {
    name: 'Category',
    description: 'Browse our products',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=400&fit=crop'
  };

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const filteredProducts = sortedProducts.filter(
    product => product.price >= priceRange[0] && product.price <= priceRange[1]
  );

  if (!id) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-black mb-4">Category Not Found</h1>
          <Link href="/categories" className="bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition-colors font-semibold">
            Browse Categories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{category.name} | E-Shop</title>
        <meta name="description" content={category.description} />
      </Head>

      <Header />

      {/* Category Header */}
      <section className="relative h-64 md:h-96">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-yellow-400">{category.name}</h1>
            <p className="text-xl text-yellow-200">{category.description}</p>
          </div>
        </div>
      </section>

      {/* Filters and Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-1/4">
              <div className="bg-white rounded-lg shadow-md p-6 border-2 border-yellow-400">
                <h3 className="text-lg font-bold text-black mb-4 flex items-center">
                  <FaFilter className="mr-2 text-yellow-600" />
                  Filters
                </h3>

                {/* Sort By */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full p-2 border-2 border-yellow-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black mb-2">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                </div>

                {/* Reset Filters */}
                <button
                  onClick={() => {
                    setSortBy('featured');
                    setPriceRange([0, 1000]);
                  }}
                  className="w-full bg-gray-200 text-black px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="lg:w-3/4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-black">
                  {filteredProducts.length} Products
                </h2>
                <div className="flex items-center space-x-2">
                  <FaSort className="text-yellow-600" />
                  <span className="text-sm text-black">Sort by: {sortBy}</span>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <p className="text-black">Loading products...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-yellow-400">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-yellow-400 transition-colors">
                          <FaHeart className="text-gray-400 hover:text-red-500" />
                        </button>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-2">{product.name}</h3>
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold text-yellow-600">
                            ${product.price.toFixed(2)}
                          </span>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => addToCart(product)}
                              className="bg-yellow-400 text-black p-2 rounded-full hover:bg-yellow-300 transition-colors"
                            >
                              <FaShoppingCart />
                            </button>
                            <Link
                              href={`/product/${product.id}`}
                              className="bg-black text-yellow-400 px-4 py-2 rounded-full hover:bg-gray-800 transition-colors text-sm font-semibold"
                            >
                              View
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-yellow-400 py-8 border-t-2 border-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 E-Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export async function getServerSideProps({ query }) {
  return {
    props: { query }
  };
}