import Head from 'next/head';
import Header from '../../components/layout/Header';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FaStar, FaShoppingCart, FaChevronLeft, FaHeart, FaTruck, FaShieldAlt, FaUndo, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '../../components/cart/CartContext';
import Link from 'next/link';
import { getProductById, getProducts } from '../../utils/supabaseService';

const productDatabase = {
  '1': {
    id: 1,
    name: 'Wireless Headphones Pro',
    category: 'electronics',
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&h=600&fit=crop'
    ],
    description: 'Experience premium sound quality with our Wireless Headphones Pro. Featuring advanced noise cancellation, 30-hour battery life, and superior comfort for all-day listening. Perfect for music lovers, professionals, and anyone who demands the best audio experience.',
    features: [
      'Active Noise Cancellation with dual microphones',
      '30-hour battery life with quick charge',
      'Premium 40mm drivers for exceptional sound',
      'Comfortable over-ear design with memory foam',
      'Bluetooth 5.0 connectivity for stable connection',
      'Built-in microphone for crystal-clear calls'
    ],
    specifications: {
      'Brand': 'AudioTech Pro',
      'Model': 'WH-1000XM4',
      'Color': 'Midnight Black',
      'Weight': '254g',
      'Battery Life': '30 hours',
      'Charging Time': '3 hours (10 min charge = 5 hours playback)',
      'Connectivity': 'Bluetooth 5.0, 3.5mm jack',
      'Driver Size': '40mm',
      'Frequency Response': '4Hz-40,000Hz',
      'Impedance': '48 ohms'
    },
    inStock: true,
    stockCount: 45,
    sku: 'ELEC-WHP-001'
  },
  '2': {
    id: 2,
    name: 'Premium Cotton T-Shirt',
    category: 'clothing',
    price: 24.99,
    originalPrice: 39.99,
    rating: 4.3,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1586790170093-cc4a27758d0b?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1516726778711-7c9b07c6e7d4?w=600&h=600&fit=crop'
    ],
    description: 'Crafted from 100% premium cotton, this comfortable t-shirt offers the perfect blend of style and comfort. Ideal for casual wear or as a versatile layering piece. The soft fabric and classic fit make it a wardrobe essential.',
    features: [
      '100% premium long-staple cotton',
      'Breathable fabric for all-day comfort',
      'Reinforced stitching for durability',
      'Pre-shrunk material to maintain fit',
      'Tag-free design for comfort',
      'Machine washable and easy care'
    ],
    specifications: {
      'Brand': 'ComfortWear',
      'Material': '100% Cotton',
      'Fit': 'Regular Fit',
      'Sizes': 'XS, S, M, L, XL, XXL',
      'Colors': 'Black, White, Navy, Gray',
      'Care': 'Machine wash cold, tumble dry low',
      'Origin': 'Made in USA',
      'Weight': '180gsm',
      'Fabric Type': 'Jersey Knit'
    },
    inStock: true,
    stockCount: 128,
    sku: 'CLO-TSH-001'
  },
  '3': {
    id: 3,
    name: 'Modern LED Desk Lamp',
    category: 'home',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.7,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1533070808128-5546a5c6b5b1?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop'
    ],
    description: 'Illuminate your workspace with this sleek and modern LED desk lamp. Featuring adjustable brightness, color temperature control, and a contemporary design that complements any decor. Perfect for home office, study, or bedroom use.',
    features: [
      '5-level adjustable brightness control',
      '3 color temperature settings (warm, neutral, cool)',
      'USB charging port for device convenience',
      'Intuitive touch controls',
      'Energy-efficient LED technology',
      'Flexible 360-degree adjustable arm design'
    ],
    specifications: {
      'Brand': 'BrightHome',
      'Power': '12W LED',
      'Color Temperature': '2700K - 6500K',
      'Brightness': '300-1000 lumens',
      'Material': 'Aluminum and ABS plastic',
      'Cord Length': '1.8m',
      'Voltage': '100-240V AC',
      'Lifespan': '50,000 hours',
      'Dimensions': '15" x 12" x 6"'
    },
    inStock: true,
    stockCount: 67,
    sku: 'HOME-LMP-001'
  }
};

const generateRelatedProducts = (category) => {
  const relatedProducts = {
    electronics: [
      { id: 4, name: 'Bluetooth Speaker', price: 49.99, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop' },
      { id: 5, name: 'USB-C Hub', price: 34.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop' },
      { id: 6, name: 'Wireless Charger', price: 24.99, image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop' }
    ],
    clothing: [
      { id: 7, name: 'Denim Jeans', price: 79.99, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop' },
      { id: 8, name: 'Wool Sweater', price: 69.99, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop' },
      { id: 9, name: 'Summer Dress', price: 59.99, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop' }
    ],
    home: [
      { id: 10, name: 'Throw Pillows Set', price: 29.99, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop' },
      { id: 11, name: 'Wall Art Canvas', price: 149.99, image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=300&h=300&fit=crop' },
      { id: 12, name: 'Plant Pot Set', price: 24.99, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop' }
    ]
  };

  return relatedProducts[category] || relatedProducts.electronics;
};

const generateReviews = (productName) => [
  {
    name: 'John D.',
    rating: 5,
    date: '2023-10-15',
    text: `Absolutely love this ${productName}! Exceeded my expectations in every way. The quality is outstanding and it arrived quickly. Highly recommend to anyone looking for a premium product!`
  },
  {
    name: 'Sarah M.',
    rating: 4,
    date: '2023-10-12',
    text: `Great product overall. The quality is excellent and it works exactly as described. Very satisfied with my purchase and would definitely buy from this store again.`
  },
  {
    name: 'Mike R.',
    rating: 5,
    date: '2023-10-10',
    text: `Perfect! Exactly what I was looking for. The attention to detail is impressive and the functionality is amazing. Will definitely buy again!`
  },
  {
    name: 'Emily L.',
    rating: 4,
    date: '2023-10-08',
    text: `Very good product for the price. Works as described and looks even better in person. Great value for money!`
  },
  {
    name: 'David K.',
    rating: 5,
    date: '2023-10-05',
    text: `Outstanding quality! This ${productName} has made my life so much easier. Worth every penny and more. Customer service was excellent too!`
  }
];

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      // First try to get from database
      let productData = null;
      try {
        productData = await getProductById(id);
      } catch (dbError) {
        console.log('Database not available, using dummy data');
      }

      // If not found in database, use dummy data
      if (!productData) {
        productData = productDatabase[id];

        // Generate generic product if no specific dummy data
        if (!productData) {
          productData = {
            id: id,
            name: `Premium Product ${id}`,
            category: 'general',
            price: 99.99,
            originalPrice: 149.99,
            rating: 4.3,
            reviews: 87,
            image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop',
            images: [
              'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop',
              'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop',
              'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop'
            ],
            description: 'Discover the perfect blend of quality and value with our premium product. Designed to meet your needs with exceptional craftsmanship and attention to detail. Experience excellence in every aspect.',
            features: [
              'High-quality materials',
              'Modern and elegant design',
              'Durable construction',
              'Easy to maintain',
              'Versatile usage options',
              'Satisfaction guaranteed'
            ],
            specifications: {
              'Brand': 'PremiumBrand',
              'Material': 'Premium Materials',
              'Dimensions': 'Standard Size',
              'Weight': 'Optimal Weight',
              'Warranty': '1 Year',
              'Origin': 'Quality Made'
            },
            inStock: true,
            stockCount: 100,
            sku: `GEN-PRD-${id}`
          };
        }
      }

      setProduct(productData);
      setSelectedImage(0);
      setReviews(generateReviews(productData.name));

      // Generate related products
      const related = generateRelatedProducts(productData.category);
      setRelatedProducts(related);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    if (product && quantity < product.stockCount) {
      setQuantity(quantity + 1);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto mb-4"></div>
          <h1 className="text-2xl font-semibold text-black">Loading product details...</h1>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-black mb-4">Product Not Found</h1>
          <Link href="/products" className="bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition-colors font-semibold">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{product.name} | E-Shop</title>
        <meta name="description" content={product.description} />
      </Head>

      <Header />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-yellow-600 hover:text-yellow-800">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/products" className="text-yellow-600 hover:text-yellow-800">Products</Link>
            <span className="text-gray-400">/</span>
            <Link href={`/category/${product.category}`} className="text-yellow-600 hover:text-yellow-800 capitalize">
              {product.category}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-black">{product.name}</span>
          </nav>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <Link href="/products" className="flex items-center text-yellow-600 hover:text-yellow-800 mb-6">
          <FaChevronLeft className="mr-2" /> Back to products
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-yellow-400">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Images */}
            <div>
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Images */}
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-yellow-400 shadow-lg'
                        : 'border-gray-200 hover:border-yellow-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded mb-2 capitalize">
                    {product.category}
                  </span>
                  <h1 className="text-3xl font-bold text-black mb-2">{product.name}</h1>

                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className={i < Math.floor(product.rating || 0) ? '' : 'text-gray-300'} />
                      ))}
                    </div>
                    <span className="ml-2 text-black font-semibold">{product.rating}</span>
                    <span className="ml-2 text-gray-600">({product.reviews} reviews)</span>
                  </div>

                  <div className="flex items-center mb-6">
                    <span className="text-3xl font-bold text-yellow-600">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <>
                        <span className="ml-3 text-lg text-gray-500 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                        <span className="ml-3 bg-red-100 text-red-600 px-2 py-1 rounded text-sm font-semibold">
                          Save ${(product.originalPrice - product.price).toFixed(2)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-6">{product.description}</p>

              {/* Stock Status */}
              <div className="mb-6">
                {product.inStock ? (
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                    <span className="text-green-600 font-semibold">
                      In Stock ({product.stockCount} available)
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                    <span className="text-red-600 font-semibold">Out of Stock</span>
                  </div>
                )}
              </div>

              {/* Quantity and Add to Cart */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center border-2 border-yellow-400 rounded-lg">
                  <button
                    onClick={decreaseQuantity}
                    className="p-3 hover:bg-yellow-50 transition-colors"
                  >
                    <FaMinus className="text-yellow-600" />
                  </button>
                  <span className="px-4 py-3 font-semibold text-black min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={increaseQuantity}
                    className="p-3 hover:bg-yellow-50 transition-colors"
                  >
                    <FaPlus className="text-yellow-600" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition-colors font-semibold flex items-center justify-center"
                >
                  <FaShoppingCart className="mr-2" />
                  Add to Cart
                </button>

                <button className="p-3 border-2 border-yellow-400 rounded-lg hover:bg-yellow-50 transition-colors">
                  <FaHeart className="text-yellow-600" />
                </button>
              </div>

              {/* SKU */}
              <div className="text-sm text-gray-600 mb-6">
                SKU: {product.sku}
              </div>

              {/* Buy Now Button */}
              <div className="flex items-center space-x-4 mb-6">
                <button
                  className="flex-1 bg-black text-yellow-400 px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold flex items-center justify-center"
                  onClick={() => {
                    for (let i = 0; i < quantity; i++) {
                      addToCart(product);
                    }
                    // Navigate to checkout
                    router.push('/checkout');
                  }}
                >
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-black mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {(product.features || []).map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-yellow-400 mr-2">✓</span>
                      <span className="text-black">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-yellow-50 rounded-lg p-4 text-center border border-yellow-200">
                  <FaTruck className="text-yellow-600 text-2xl mx-auto mb-2" />
                  <p className="text-sm text-black font-semibold">Free Shipping</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4 text-center border border-yellow-200">
                  <FaShieldAlt className="text-yellow-600 text-2xl mx-auto mb-2" />
                  <p className="text-sm text-black font-semibold">Secure Payment</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4 text-center border border-yellow-200">
                  <FaUndo className="text-yellow-600 text-2xl mx-auto mb-2" />
                  <p className="text-sm text-black font-semibold">Easy Returns</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-12">
          <div className="bg-white rounded-lg shadow-md border-2 border-yellow-400">
            {/* Tab Headers */}
            <div className="border-b border-yellow-400">
              <div className="flex space-x-8 px-6">
                <button className="py-4 border-b-2 border-yellow-400 text-yellow-600 font-semibold">
                  Specifications
                </button>
                <button className="py-4 text-gray-600 hover:text-black transition-colors">
                  Reviews
                </button>
                <button className="py-4 text-gray-600 hover:text-black transition-colors">
                  Shipping
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {/* Specifications */}
              <div>
                <h3 className="text-xl font-bold text-black mb-4">Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(product.specifications || {}).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600 capitalize">{key}:</span>
                      <span className="text-black font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <div className="bg-white rounded-lg shadow-md p-6 border-2 border-yellow-400">
            <h3 className="text-2xl font-bold text-black mb-6">Customer Reviews</h3>

            {/* Overall Rating */}
            <div className="flex items-center mb-8">
              <div className="text-4xl font-bold text-yellow-600 mr-4">{product.rating}</div>
              <div>
                <div className="flex items-center mb-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-600">Based on {product.reviews} reviews</p>
              </div>
            </div>

            {/* Individual Reviews */}
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.name} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-black">{review.name}</h4>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`${
                              i < review.rating
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            } text-sm`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">{review.date}</span>
                  </div>
                  <p className="text-gray-700">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-black mb-6">Related Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map(relatedProduct => (
              <div key={relatedProduct.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-yellow-400">
                <div className="h-48 overflow-hidden">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-black mb-2">{relatedProduct.name}</h3>
                  <p className="text-yellow-600 font-bold text-lg">${relatedProduct.price.toFixed(2)}</p>
                  <Link
                    href={`/product/${relatedProduct.id}`}
                    className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300 transition-colors font-semibold mt-2 inline-block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="bg-black text-yellow-400 py-8 border-t-2 border-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 E-Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}