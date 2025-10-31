import Head from 'next/head';
import Header from '../components/layout/Header';
import { useCart } from '../components/cart/CartContext';
import Link from 'next/link';
import { FaTrash, FaChevronLeft, FaShoppingCart } from 'react-icons/fa';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Shopping Cart | E-Shop</title>
        <meta name="description" content="Your shopping cart" />
      </Head>

      <Header />

      <main className="container mx-auto px-4 py-8">
        <Link href="/products" className="flex items-center text-blue-600 hover:underline mb-6">
          <FaChevronLeft className="mr-2" /> Continue Shopping
        </Link>
        
        <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>
        
        {cart.items.length === 0 ? (
          <div className="text-center py-12">
            <FaShoppingCart className="mx-auto text-gray-400 text-5xl mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some items to get started!</p>
            <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {cart.items.map(item => (
                  <div key={item.id} className="border-b border-gray-200 p-6 flex flex-col md:flex-row">
                    <div className="md:w-1/4 mb-4 md:mb-0 flex justify-center">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32 flex items-center justify-center">
                        <span className="text-gray-500">Product Image</span>
                      </div>
                    </div>
                    
                    <div className="md:w-3/4 md:pl-6">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">{item.name}</h3>
                          <p className="text-gray-600">${item.price.toFixed(2)}</p>
                        </div>
                        
                        <button 
                          className="text-red-500 hover:text-red-700"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                      
                      <div className="mt-4 flex items-center">
                        <span className="mr-3">Quantity:</span>
                        <div className="flex items-center border border-gray-300 rounded">
                          <button 
                            className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="px-4 py-1">{item.quantity}</span>
                          <button 
                            className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${cart.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>${cart.total > 0 ? '5.99' : '0.00'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${(cart.total * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${(cart.total + 5.99 + (cart.total * 0.08)).toFixed(2)}</span>
                  </div>
                </div>
                
                <Link 
                  href="/checkout" 
                  className="w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition duration-300 block"
                >
                  Proceed to Checkout
                </Link>
                
                <p className="text-center text-gray-500 text-sm mt-4">
                  Shipping to United States (5.99)
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 E-Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}