// utils/products.ts
export interface Product {
    id: number
    name: string
    brand?: string
    price: number
    oldPrice?: number
    rating: number
    reviews: number
    category: string
    image: string
    badge?: string
    stock?: number
    isLatest?: boolean
    isBestSeller?: boolean
    isDeal?: boolean
  }
  
  export const PRODUCTS: Product[] = [
    { id: 1,  name: 'Wireless Bluetooth Earbuds', brand: 'SoundCore',  price: 42500,  oldPrice: 55000,  rating: 4.8, reviews: 120, category: 'electronics', image: '/images/products/earbuds.jpg',  badge: 'Best Seller', stock: 14, isBestSeller: true, isDeal: true },
    { id: 2,  name: 'Smart Watch Series 8',       brand: 'FitTech',    price: 65000,  oldPrice: 80000,  rating: 4.7, reviews: 89,  category: 'electronics', image: '/images/products/watch.jpg',    badge: 'Popular',     stock: 8,  isBestSeller: true, isDeal: true },
    { id: 3,  name: 'Laptop Backpack',            brand: 'UrbanCarry', price: 35000,  oldPrice: 45000,  rating: 4.6, reviews: 64,  category: 'fashion',     image: '/images/products/backpack.jpg', badge: '',            stock: 22, isDeal: true },
    { id: 4,  name: 'Premium Running Shoes',      brand: 'StridePro',  price: 48000,  oldPrice: 60000,  rating: 4.9, reviews: 156, category: 'sports',      image: '/images/products/shoes.jpg',    badge: 'Hot',         stock: 6,  isBestSeller: true, isDeal: true },
    { id: 5,  name: 'Digital Camera',             brand: 'Lumina',     price: 185000, oldPrice: 220000, rating: 4.8, reviews: 45,  category: 'electronics', image: '/images/products/camera.jpg',   badge: '',            stock: 3,  isBestSeller: true, isDeal: true },
    { id: 6,  name: 'Bluetooth Speaker',          brand: 'SoundCore',  price: 28000,  oldPrice: 35000,  rating: 4.5, reviews: 72,  category: 'electronics', image: '/images/products/speaker.jpg',  badge: '',            stock: 0,  isDeal: true },
    { id: 7,  name: 'Minimalist Desk Lamp',       brand: 'HomeLight',  price: 18500,  oldPrice: 24000,  rating: 4.4, reviews: 33,  category: 'home-living', image: '/images/products/lamp.jpg',     badge: '',            stock: 12, isLatest: true },
    { id: 8,  name: 'Leather Wallet',             brand: 'Craft & Co', price: 15000,  oldPrice: 20000,  rating: 4.6, reviews: 41,  category: 'fashion',     image: '/images/products/wallet.jpg',   badge: '',            stock: 15 },
    { id: 9,  name: 'Yoga Mat Pro',               brand: 'ZenFlow',    price: 22000,  oldPrice: 30000,  rating: 4.7, reviews: 58,  category: 'sports',      image: '/images/products/yoga.jpg',     badge: '',            stock: 18, isBestSeller: true },
    { id: 10, name: 'Ceramic Coffee Mug Set',     brand: 'Terracotta', price: 12000,  oldPrice: 16000,  rating: 4.5, reviews: 27,  category: 'home-living', image: '/images/products/mugs.jpg',     badge: '',            stock: 30, isLatest: true },
    { id: 11, name: 'Skincare Gift Set',          brand: 'GlowLab',    price: 32000,  oldPrice: 42000,  rating: 4.8, reviews: 92,  category: 'beauty',      image: '/images/products/skincare.jpg', badge: 'New',         stock: 9,  isLatest: true, isBestSeller: true, isDeal: true },
    { id: 12, name: 'Board Game: Strategy',       brand: 'TableTop',   price: 25000,  oldPrice: 32000,  rating: 4.7, reviews: 63,  category: 'toys',        image: '/images/products/boardgame.jpg', badge: '',            stock: 11, isLatest: true },
    { id: 13, name: 'Wireless Charging Pad',      brand: 'FitTech',    price: 14000,  oldPrice: 19000,  rating: 4.3, reviews: 22,  category: 'electronics', image: '/images/products/charger.jpg',  badge: '',            stock: 25, isLatest: true },
    { id: 14, name: 'Winter Jacket',              brand: 'NordWear',   price: 58000,  oldPrice: 75000,  rating: 4.6, reviews: 47,  category: 'fashion',     image: '/images/products/jacket.jpg',   badge: '',            stock: 7,  isLatest: true, isDeal: true }
  ]