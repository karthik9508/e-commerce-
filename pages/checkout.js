import Head from 'next/head';
import Header from '../components/layout/Header';
import { useState } from 'react';
import { useCart } from '../components/cart/CartContext';
import { useRouter } from 'next/router';
import { FaChevronLeft } from 'react-icons/fa';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
  });
  
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    // Basic validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsProcessing(true);
      
      try {
        // Create a checkout session on the server
        const response = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            items: cart.items,
            email: formData.email,
            shippingDetails: {
              name: `${formData.firstName} ${formData.lastName}`,
              address: {
                line1: formData.address,
                city: formData.city,
                postal_code: formData.zipCode,
              }
            }
          }),
        });
        
        if (!response.ok) {
          throw new Error('Failed to create checkout session');
        }
        
        const { sessionId } = await response.json();
        
        // Redirect to Stripe checkout
        window.location.href = `https://checkout.stripe.com/pay/${sessionId}`;
      } catch (error) {
        console.error('Error creating checkout session:', error);
        alert('An error occurred while processing your order. Please try again.');
        setIsProcessing(false);
      }
    }
  };
  
  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-semibold text-black">Your cart is empty</h1>
          <p className="text-gray-600 mt-2">Add some items before checkout</p>
          <button
            onClick={() => router.push('/products')}
            className="mt-4 bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition duration-300 font-semibold border-2 border-yellow-400"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Checkout | E-Shop</title>
        <meta name="description" content="Complete your purchase" />
      </Head>

      <Header />

      <main className="container mx-auto px-4 py-8">
        <button
          onClick={() => router.back()}
          className="flex items-center text-yellow-600 hover:text-yellow-700 mb-6 font-semibold"
        >
          <FaChevronLeft className="mr-2" /> Back
        </button>

        <h1 className="text-3xl font-bold mb-8 text-black">Checkout</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-yellow-400">
                <h2 className="text-xl font-bold mb-4 text-black flex items-center">
                  <span className="bg-yellow-400 text-black px-3 py-1 rounded-lg mr-2">📋</span>
                  Order Summary
                </h2>

                <div className="space-y-4">
                  {cart.items.map(item => (
                    <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-yellow-200">
                      <div>
                        <p className="font-semibold text-black">{item.name}</p>
                        <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-yellow-600">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t-2 border-yellow-400 pt-4 mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Subtotal</span>
                    <span className="font-semibold">${cart.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Shipping</span>
                    <span className="font-semibold">${cart.total > 0 ? '5.99' : '0.00'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Tax</span>
                    <span className="font-semibold">${(cart.total * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t-2 border-yellow-400">
                    <span className="text-black">Total</span>
                    <span className="text-yellow-600">${(cart.total + 5.99 + (cart.total * 0.08)).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Checkout Form */}
            <div>
              <div className="bg-white rounded-lg shadow-md p-6 border-2 border-yellow-400">
                <h2 className="text-xl font-bold mb-6 text-black flex items-center">
                  <span className="bg-yellow-400 text-black px-3 py-1 rounded-lg mr-2">🚚</span>
                  Shipping Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 mb-2 font-semibold" htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full p-3 border-2 ${errors.firstName ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                      placeholder="John"
                    />
                    {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-semibold" htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full p-3 border-2 ${errors.lastName ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                      placeholder="Doe"
                    />
                    {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 mb-2 font-semibold" htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full p-3 border-2 ${errors.email ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 mb-2 font-semibold" htmlFor="address">Address</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={`w-full p-3 border-2 ${errors.address ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                    placeholder="123 Main St"
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 mb-2 font-semibold" htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`w-full p-3 border-2 ${errors.city ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                      placeholder="New York"
                    />
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-semibold" htmlFor="zipCode">ZIP Code</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      className={`w-full p-3 border-2 ${errors.zipCode ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                      placeholder="10001"
                    />
                    {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                  </div>
                </div>
                
                <h2 className="text-xl font-bold mb-6 mt-8 text-black flex items-center">
                  <span className="bg-yellow-400 text-black px-3 py-1 rounded-lg mr-2">💳</span>
                  Payment Information
                </h2>

                <div className="mb-4">
                  <label className="block text-gray-700 mb-2 font-semibold" htmlFor="cardNumber">Card Number</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={(e) => {
                      // Format card number to show spaces
                      const value = e.target.value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
                      if (value.length <= 19) {
                        setFormData(prev => ({ ...prev, cardNumber: value }));
                      }

                      // Clear error when user starts typing
                      if (errors.cardNumber) {
                        setErrors(prev => ({ ...prev, cardNumber: '' }));
                      }
                    }}
                    className={`w-full p-3 border-2 ${errors.cardNumber ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                    placeholder="1234 5678 9012 3456"
                  />
                  {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 mb-2 font-semibold" htmlFor="cardName">Name on Card</label>
                  <input
                    type="text"
                    id="cardName"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    className={`w-full p-3 border-2 ${errors.cardName ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                    placeholder="John Doe"
                  />
                  {errors.cardName && <p className="text-red-500 text-sm mt-1">{errors.cardName}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-gray-700 mb-2 font-semibold" htmlFor="expiryDate">Expiry Date</label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={(e) => {
                        let value = e.target.value;
                        // Add / after 2 digits
                        if (value.length === 2 && !value.includes('/')) {
                          value = value + '/';
                        }
                        if (value.length > 5) return;

                        setFormData(prev => ({ ...prev, expiryDate: value }));

                        // Clear error when user starts typing
                        if (errors.expiryDate) {
                          setErrors(prev => ({ ...prev, expiryDate: '' }));
                        }
                      }}
                      className={`w-full p-3 border-2 ${errors.expiryDate ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                      placeholder="MM/YY"
                    />
                    {errors.expiryDate && <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-semibold" htmlFor="cvv">CVV</label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      value={formData.cvv}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '').slice(0, 3);
                        setFormData(prev => ({ ...prev, cvv: value }));

                        // Clear error when user starts typing
                        if (errors.cvv) {
                          setErrors(prev => ({ ...prev, cvv: '' }));
                        }
                      }}
                      className={`w-full p-3 border-2 ${errors.cvv ? 'border-red-500' : 'border-yellow-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
                      placeholder="123"
                    />
                    {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-black py-3 rounded-lg hover:bg-yellow-300 transition duration-300 font-bold border-2 border-yellow-400 flex items-center justify-center"
                >
                  <span className="mr-2">🛒</span>
                  {isProcessing ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>

      <footer className="bg-black text-yellow-400 py-8 mt-12 border-t-2 border-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 E-Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}