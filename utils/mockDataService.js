// Mock data to be used when Supabase is not available
const mockProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image: "/placeholder-image.jpg",
    category: "Electronics",
    rating: 4.5,
    description: "High-quality wireless headphones with noise cancellation",
    features: [
      "Noise cancellation technology",
      "30-hour battery life",
      "Bluetooth 5.0 connectivity",
      "Built-in microphone",
      "Comfortable over-ear design"
    ]
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    image: "/placeholder-image.jpg",
    category: "Electronics",
    rating: 4.7,
    description: "Feature-rich smartwatch with health monitoring",
    features: [
      "Heart rate monitoring",
      "Sleep tracking",
      "Water resistant up to 50m",
      "7-day battery life",
      "Smart notifications"
    ]
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 49.99,
    image: "/placeholder-image.jpg",
    category: "Accessories",
    rating: 4.3,
    description: "Durable backpack with laptop compartment",
    features: [
      "Padded laptop compartment (fits up to 15.6\")",
      "Water-resistant material",
      "Multiple storage compartments",
      "Padded shoulder straps",
      "Laptop sleeve with additional padding"
    ]
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 79.99,
    image: "/placeholder-image.jpg",
    category: "Electronics",
    rating: 4.2,
    description: "Portable speaker with rich sound quality",
    features: [
      "360° sound projection",
      "Water resistant",
      "20 hours battery life",
      "Hands-free calling"
    ]
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 89.99,
    image: "/placeholder-image.jpg",
    category: "Footwear",
    rating: 4.8,
    description: "Comfortable running shoes for daily exercise",
    features: [
      "Breathable mesh material",
      "Cushioned sole",
      "Lightweight design",
      "Non-slip grip"
    ]
  }
];

const mockCategories = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Accessories" },
  { id: 3, name: "Footwear" },
  { id: 4, name: "Home" }
];

export const getMockProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts), 300);
  });
};

export const getMockProductById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === parseInt(id));
      if (product) {
        resolve(product);
      } else {
        reject(new Error('Product not found'));
      }
    }, 300);
  });
};

export const getMockCategories = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockCategories), 300);
  });
};

// Add a check function to see if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return typeof window !== 'undefined' && 
         process.env.NEXT_PUBLIC_SUPABASE_URL && 
         process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
         process.env.NEXT_PUBLIC_SUPABASE_URL.includes('supabase.co');
};