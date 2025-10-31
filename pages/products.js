import Head from 'next/head';
import Header from '../components/layout/Header';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaStar } from 'react-icons/fa';
import { getProducts } from '../utils/supabaseService';

export default function Products() {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const fetchedProducts = await getProducts();
        setAllProducts(fetchedProducts);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(fetchedProducts.map(p => p.category))];
        setCategories(["All", ...uniqueCategories]);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let result = allProducts;
    
    // Filter by category
    if (selectedCategory !== "All") {
      result = result.filter(product => product.category === selectedCategory);
    }
    
    // Filter by search term
    if (searchTerm) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort products
    result = [...result].sort((a, b) => {
      if (sortBy === "price-low") {
        return a.price - b.price;
      } else if (sortBy === "price-high") {
        return b.price - a.price;
      } else {
        return a.name.localeCompare(b.name);
      }
    });
    
    setFilteredProducts(result);
  }, [allProducts, selectedCategory, searchTerm, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Products | E-Shop</title>
        <meta name="description" content="Browse our collection of products" />
      </Head>

      <Header />

      {/* Hero Section */}
      <section className="bg-black text-yellow-400 py-12 border-b-2 border-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-xl">Discover our amazing collection</p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">
        {/* Filters and Search */}
        <div className="mb-8 p-6 bg-white rounded-lg shadow-sm border-2 border-yellow-400">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full p-3 border-2 border-yellow-400 rounded-lg pl-10 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <FaSearch className="absolute left-3 top-4 text-yellow-600" />
            </div>

            {/* Category Filter */}
            <div>
              <select
                className="w-full p-3 border-2 border-yellow-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                className="w-full p-3 border-2 border-yellow-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-black">Loading products...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => {
              const dummyImages = [
                'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1523170335258-f5ed9442cd11?w=400&h=300&fit=crop'
              ];

              return (
                <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-yellow-400">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={dummyImages[index % dummyImages.length]}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold mb-1 text-black">{product.name}</h3>
                        <p className="text-gray-500 text-sm mb-2">{product.category}</p>
                      </div>
                      <div className="flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded border border-yellow-400">
                        <FaStar className="mr-1" />
                        <span>{product.rating || 4.5}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-yellow-600">${product.price.toFixed(2)}</span>
                      <Link
                        href={`/product/${product.id}`}
                        className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300 transition duration-300 text-sm font-semibold"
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
            <h2 className="text-xl font-semibold text-black">No products found</h2>
            <p className="text-gray-600 mt-2">Try adjusting your search or filter criteria</p>
            <Link
              href="/categories"
              className="mt-4 inline-block bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition duration-300 font-semibold"
            >
              Browse Categories
            </Link>
          </div>
        )}
      </main>

      <footer className="bg-black text-yellow-400 py-8 mt-12 border-t-2 border-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 E-Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}