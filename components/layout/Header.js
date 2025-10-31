import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import {
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaSearch,
  FaUser,
  FaHeart,
  FaChevronDown,
  FaPhone,
  FaEnvelope,
  FaTruck,
  FaShieldAlt,
  FaUndo
} from 'react-icons/fa';
import { useCart } from '../../components/cart/CartContext';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoryDropdown, setCategoryDropdown] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [cartPreview, setCartPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { cart } = useCart();

  const searchRef = useRef(null);
  const categoryRef = useRef(null);
  const userRef = useRef(null);
  const cartRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setCategoryDropdown(false);
      }
      if (userRef.current && !userRef.current.contains(event.target)) {
        setUserDropdown(false);
      }
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setCartPreview(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const categories = [
    { name: 'Electronics', href: '/products?category=electronics' },
    { name: 'Clothing', href: '/products?category=clothing' },
    { name: 'Accessories', href: '/products?category=accessories' },
    { name: 'Home & Garden', href: '/products?category=home' },
    { name: 'Sports', href: '/products?category=sports' },
  ];

  const totalItems = (cart.items || []).reduce((total, item) => total + (item.quantity || 0), 0);
  const totalPrice = (cart.items || []).reduce((total, item) => total + ((item.price || 0) * (item.quantity || 0)), 0);

  return (
    <>
      {/* Promotional Banner */}
      <div className="bg-black text-yellow-400 py-2 text-sm border-b-2 border-yellow-400">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="hidden md:flex items-center space-x-6">
            <span className="flex items-center">
              <FaPhone className="mr-2" />
              +1-234-567-8900
            </span>
            <span className="flex items-center">
              <FaEnvelope className="mr-2" />
              support@eshop.com
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <FaTruck className="mr-1" />
              Free Shipping on orders over $50
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-black text-yellow-400 shadow-lg sticky top-0 z-50 border-b-2 border-yellow-400">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold tracking-wide flex items-center">
                <span className="text-yellow-400">E</span>-Shop
                <span className="ml-2 text-xs bg-yellow-400 text-black px-2 py-1 rounded-full font-bold">NEW</span>
              </Link>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex flex-1 max-w-xl mx-8">
              <div ref={searchRef} className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for products, brands, categories..."
                  className="w-full px-4 py-3 pr-12 rounded-full text-gray-900 bg-gray-100 border-2 border-yellow-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-yellow-400 text-black p-2 rounded-full hover:bg-yellow-300 transition-colors">
                  <FaSearch />
                </button>

                {/* Search Suggestions */}
                {searchOpen && (
                  <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl text-gray-900 overflow-hidden border-2 border-yellow-400">
                    <div className="p-4 border-b border-yellow-400">
                      <p className="text-sm text-gray-600 font-semibold">Popular Searches</p>
                    </div>
                    <div className="p-2">
                      {['Laptops', 'Smartphones', 'Headphones', 'Fashion'].map((term) => (
                        <button
                          key={term}
                          className="w-full text-left px-4 py-2 hover:bg-yellow-50 hover:text-black rounded transition-colors"
                          onClick={() => {
                            setSearchTerm(term);
                            setSearchOpen(false);
                          }}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex items-center space-x-4">
              {/* User Account */}
              <div ref={userRef} className="relative">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="hover:bg-yellow-400 hover:text-black p-2 rounded-full transition-colors"
                >
                  <FaUser size={20} />
                </button>
                {userDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl text-gray-900 overflow-hidden border-2 border-yellow-400">
                    <Link href="/account" className="block px-4 py-3 hover:bg-yellow-50 hover:text-black transition-colors">
                      My Account
                    </Link>
                    <Link href="/orders" className="block px-4 py-3 hover:bg-yellow-50 hover:text-black transition-colors">
                      Orders
                    </Link>
                    <Link href="/wishlist" className="block px-4 py-3 hover:bg-yellow-50 hover:text-black transition-colors">
                      Wishlist
                    </Link>
                    <hr className="my-1 border-yellow-400" />
                    <button className="w-full text-left px-4 py-3 hover:bg-yellow-50 hover:text-black transition-colors">
                      Sign Out
                    </button>
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <Link href="/wishlist" className="hover:bg-yellow-400 hover:text-black p-2 rounded-full transition-colors relative">
                <FaHeart size={20} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-yellow-400 rounded-full"></span>
              </Link>

              {/* Cart */}
              <div ref={cartRef} className="relative">
                <button
                  onClick={() => setCartPreview(!cartPreview)}
                  className="hover:bg-yellow-400 hover:text-black p-2 rounded-full transition-colors relative"
                >
                  <FaShoppingCart size={20} />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-yellow-400 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                      {totalItems}
                    </span>
                  )}
                </button>

                {/* Cart Preview */}
                {cartPreview && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl text-gray-900 overflow-hidden border-2 border-yellow-400">
                    <div className="p-4 border-b border-yellow-400">
                      <h3 className="font-semibold">Shopping Cart</h3>
                    </div>
                    {cart.items && cart.items.length > 0 ? (
                      <>
                        <div className="max-h-64 overflow-y-auto">
                          {(cart.items || []).slice(0, 3).map((item) => (
                            <div key={item.id} className="p-4 border-b border-gray-200 flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg border border-yellow-400"></div>
                              <div className="flex-1">
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-sm text-gray-600">
                                  ${item.price.toFixed(2)} x {item.quantity}
                                </p>
                              </div>
                              <p className="font-semibold text-yellow-600">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div className="p-4 border-t border-yellow-400">
                          <div className="flex justify-between items-center mb-3">
                            <span className="font-semibold">Total:</span>
                            <span className="font-bold text-lg text-yellow-600">${totalPrice.toFixed(2)}</span>
                          </div>
                          <Link
                            href="/cart"
                            className="w-full bg-yellow-400 text-black py-2 rounded-lg hover:bg-yellow-300 transition-colors text-center block font-semibold"
                            onClick={() => setCartPreview(false)}
                          >
                            View Cart
                          </Link>
                        </div>
                      </>
                    ) : (
                      <div className="p-8 text-center">
                        <p className="text-gray-500">Your cart is empty</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <button onClick={toggleMenu} className="hover:bg-yellow-400 hover:text-black p-2 rounded-full transition-colors">
                  {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Navigation - Desktop */}
          <nav className="hidden lg:flex items-center justify-between py-3 border-t border-yellow-400">
            <div className="flex items-center space-x-8">
              {/* Categories Dropdown */}
              <div ref={categoryRef} className="relative">
                <button
                  onClick={() => setCategoryDropdown(!categoryDropdown)}
                  className="flex items-center space-x-2 hover:text-yellow-300 transition-colors font-medium"
                >
                  <span>Categories</span>
                  <FaChevronDown className={`transition-transform ${categoryDropdown ? 'rotate-180' : ''}`} />
                </button>
                {categoryDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl text-gray-900 overflow-hidden border-2 border-yellow-400">
                    {categories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        className="block px-4 py-3 hover:bg-yellow-50 hover:text-black transition-colors"
                        onClick={() => setCategoryDropdown(false)}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/products" className="hover:text-yellow-300 transition-colors">All Products</Link>
              <Link href="/categories" className="hover:text-yellow-300 transition-colors">Categories</Link>
              <Link href="/deals" className="hover:text-yellow-300 transition-colors text-yellow-300 font-semibold">
                🎉 Hot Deals
              </Link>
              <Link href="/new-arrivals" className="hover:text-yellow-300 transition-colors">New Arrivals</Link>
              <Link href="/about" className="hover:text-yellow-300 transition-colors">About Us</Link>
              <Link href="/contact" className="hover:text-yellow-300 transition-colors">Contact</Link>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center space-x-6 text-sm">
              <span className="flex items-center space-x-1">
                <FaShieldAlt />
                <span>Secure</span>
              </span>
              <span className="flex items-center space-x-1">
                <FaUndo />
                <span>Easy Returns</span>
              </span>
            </div>
          </nav>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-yellow-400 bg-black">
            <div className="container mx-auto px-4 py-4">
              {/* Mobile Search */}
              <div className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full px-4 py-3 pr-12 rounded-full text-gray-900 bg-gray-100 border-2 border-yellow-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-yellow-400 text-black p-2 rounded-full">
                    <FaSearch />
                  </button>
                </div>
              </div>

              {/* Mobile Menu Items */}
              <nav className="space-y-3">
                <Link href="/" className="block py-2 hover:text-yellow-300 transition-colors" onClick={toggleMenu}>
                  Home
                </Link>

                {/* Mobile Categories */}
                <div>
                  <button
                    onClick={() => setCategoryDropdown(!categoryDropdown)}
                    className="w-full flex items-center justify-between py-2 hover:text-yellow-300 transition-colors font-medium"
                  >
                    <span>Categories</span>
                    <FaChevronDown className={`transition-transform ${categoryDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {categoryDropdown && (
                    <div className="ml-4 mt-2 space-y-2">
                      {categories.map((category) => (
                        <Link
                          key={category.name}
                          href={category.href}
                          className="block py-1 hover:text-yellow-300 transition-colors"
                          onClick={toggleMenu}
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link href="/products" className="block py-2 hover:text-yellow-300 transition-colors" onClick={toggleMenu}>
                  All Products
                </Link>
                <Link href="/categories" className="block py-2 hover:text-yellow-300 transition-colors" onClick={toggleMenu}>
                  Categories
                </Link>
                <Link href="/deals" className="block py-2 hover:text-yellow-300 transition-colors" onClick={toggleMenu}>
                  🎉 Hot Deals
                </Link>
                <Link href="/cart" className="block py-2 hover:text-yellow-300 transition-colors flex items-center" onClick={toggleMenu}>
                  <FaShoppingCart className="mr-2" />
                  Cart ({totalItems})
                </Link>
                <Link href="/wishlist" className="block py-2 hover:text-yellow-300 transition-colors flex items-center" onClick={toggleMenu}>
                  <FaHeart className="mr-2" />
                  Wishlist
                </Link>
                <Link href="/account" className="block py-2 hover:text-yellow-300 transition-colors" onClick={toggleMenu}>
                  My Account
                </Link>
              </nav>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;