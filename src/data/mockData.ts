// Mock data for the e-commerce application

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  sellerId: string;
  sellerName: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'buyer' | 'seller';
  phone?: string;
  address?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  shippingAddress: string;
}

// Mock Products
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Features active noise cancellation, comfortable over-ear design, and crystal-clear audio quality.',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800&h=800&fit=crop',
    ],
    category: 'Electronics',
    rating: 4.8,
    reviews: 2456,
    inStock: true,
    sellerId: 'seller1',
    sellerName: 'TechGear Pro',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Minimalist Leather Watch',
    description: 'Elegant minimalist watch with genuine leather strap and sapphire crystal glass. Japanese quartz movement ensures precise timekeeping.',
    price: 149.00,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&h=800&fit=crop',
    ],
    category: 'Accessories',
    rating: 4.6,
    reviews: 892,
    inStock: true,
    sellerId: 'seller2',
    sellerName: 'Luxe Timepieces',
    createdAt: '2024-02-20',
  },
  {
    id: '3',
    name: 'Smart Fitness Tracker',
    description: 'Advanced fitness tracker with heart rate monitoring, sleep tracking, and 7-day battery life. Water-resistant up to 50 meters.',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=800&h=800&fit=crop',
    ],
    category: 'Electronics',
    rating: 4.4,
    reviews: 1567,
    inStock: true,
    sellerId: 'seller1',
    sellerName: 'TechGear Pro',
    createdAt: '2024-03-10',
  },
  {
    id: '4',
    name: 'Organic Cotton T-Shirt',
    description: 'Sustainable and comfortable organic cotton t-shirt. Pre-shrunk, breathable fabric perfect for everyday wear.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=800&fit=crop',
    ],
    category: 'Clothing',
    rating: 4.7,
    reviews: 445,
    inStock: true,
    sellerId: 'seller3',
    sellerName: 'EcoWear',
    createdAt: '2024-01-28',
  },
  {
    id: '5',
    name: 'Portable Bluetooth Speaker',
    description: 'Compact yet powerful Bluetooth speaker with 360° sound. IPX7 waterproof rating and 12-hour playtime.',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&h=800&fit=crop',
    ],
    category: 'Electronics',
    rating: 4.5,
    reviews: 987,
    inStock: true,
    sellerId: 'seller1',
    sellerName: 'TechGear Pro',
    createdAt: '2024-02-05',
  },
  {
    id: '6',
    name: 'Premium Yoga Mat',
    description: 'Extra thick eco-friendly yoga mat with alignment lines. Non-slip surface and carrying strap included.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop',
    ],
    category: 'Sports',
    rating: 4.9,
    reviews: 678,
    inStock: true,
    sellerId: 'seller4',
    sellerName: 'FitLife Gear',
    createdAt: '2024-03-01',
  },
  {
    id: '7',
    name: 'Stainless Steel Water Bottle',
    description: 'Double-walled vacuum insulated bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&h=800&fit=crop',
    ],
    category: 'Accessories',
    rating: 4.6,
    reviews: 1234,
    inStock: true,
    sellerId: 'seller3',
    sellerName: 'EcoWear',
    createdAt: '2024-01-10',
  },
  {
    id: '8',
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=800&h=800&fit=crop',
    ],
    category: 'Electronics',
    rating: 4.3,
    reviews: 567,
    inStock: false,
    sellerId: 'seller1',
    sellerName: 'TechGear Pro',
    createdAt: '2024-02-15',
  },
];

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    role: 'buyer',
    phone: '+1 234 567 8900',
    address: '123 Main St, New York, NY 10001',
  },
  {
    id: 'seller1',
    name: 'TechGear Pro',
    email: 'tech@example.com',
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
    role: 'seller',
    phone: '+1 234 567 8901',
    address: '456 Tech Ave, San Francisco, CA 94102',
  },
];

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: 'order1',
    userId: 'user1',
    items: [
      { product: mockProducts[0], quantity: 1 },
      { product: mockProducts[2], quantity: 2 },
    ],
    total: 379.97,
    status: 'delivered',
    createdAt: '2024-03-15',
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    id: 'order2',
    userId: 'user1',
    items: [
      { product: mockProducts[1], quantity: 1 },
    ],
    total: 149.00,
    status: 'shipped',
    createdAt: '2024-03-18',
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    id: 'order3',
    userId: 'user1',
    items: [
      { product: mockProducts[4], quantity: 1 },
      { product: mockProducts[6], quantity: 2 },
    ],
    total: 139.97,
    status: 'processing',
    createdAt: '2024-03-20',
    shippingAddress: '123 Main St, New York, NY 10001',
  },
];

// Dashboard analytics data
export const salesData = [
  { month: 'Jan', sales: 4500, orders: 45 },
  { month: 'Feb', sales: 5200, orders: 52 },
  { month: 'Mar', sales: 4800, orders: 48 },
  { month: 'Apr', sales: 6100, orders: 61 },
  { month: 'May', sales: 5600, orders: 56 },
  { month: 'Jun', sales: 7200, orders: 72 },
];

export const categoryData = [
  { name: 'Electronics', value: 45, fill: 'var(--color-chart-1)' },
  { name: 'Accessories', value: 25, fill: 'var(--color-chart-2)' },
  { name: 'Clothing', value: 15, fill: 'var(--color-chart-3)' },
  { name: 'Sports', value: 10, fill: 'var(--color-chart-4)' },
  { name: 'Other', value: 5, fill: 'var(--color-chart-5)' },
];

export const spendingData = [
  { month: 'Jan', amount: 250 },
  { month: 'Feb', amount: 180 },
  { month: 'Mar', amount: 320 },
  { month: 'Apr', amount: 150 },
  { month: 'May', amount: 420 },
  { month: 'Jun', amount: 280 },
];

