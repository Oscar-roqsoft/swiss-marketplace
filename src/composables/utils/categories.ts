// utils/categories.ts
import {
    Laptop, Shirt, House, Sparkles, Dumbbell, Gamepad2,
    Car, BookOpen, Stethoscope, Baby
  } from 'lucide-vue-next'
  
  export interface Category {
    slug: string
    name: string
    tagline: string
    icon: any
    image: string
  }
  
  export const CATEGORIES: Category[] = [
    {
      slug: 'electronics',
      name: 'Electronics',
      tagline: 'Tech, audio, and gadgets',
      icon: Laptop,
      image: '/images/categories/electronics.jpg'
    },
    {
      slug: 'fashion',
      name: 'Fashion',
      tagline: 'Style for every occasion',
      icon: Shirt,
      image: '/images/categories/fashion.jpg'
    },
    {
      slug: 'home-living',
      name: 'Home & Living',
      tagline: 'Design your space',
      icon: House,
      image: '/images/categories/home.jpg'
    },
    {
      slug: 'beauty',
      name: 'Beauty',
      tagline: 'Skincare, makeup, and more',
      icon: Sparkles,
      image: '/images/categories/beauty.jpg'
    },
    {
      slug: 'sports',
      name: 'Sports & Outdoors',
      tagline: 'Gear up for adventure',
      icon: Dumbbell,
      image: '/images/categories/sports.jpg'
    },
    {
      slug: 'toys',
      name: 'Toys & Games',
      tagline: 'Fun for all ages',
      icon: Gamepad2,
      image: '/images/categories/toys.jpg'
    },
    {
      slug: 'automotive',
      name: 'Automotive',
      tagline: 'Car essentials and accessories',
      icon: Car,
      image: '/images/categories/automotive.jpg'
    },
    {
      slug: 'books',
      name: 'Books & Stationery',
      tagline: 'Read, write, create',
      icon: BookOpen,
      image: '/images/categories/books.jpg'
    },
    {
      slug: 'health',
      name: 'Health & Wellness',
      tagline: 'Care for body and mind',
      icon: Stethoscope,
      image: '/images/categories/health.jpg'
    },
    {
      slug: 'kids-fashion',
      name: "Kids' Fashion",
      tagline: 'For the little ones',
      icon: Baby,
      image: '/images/categories/kids.jpg'
    }
  ]
  
  export const getCategoryBySlug = (slug: string) =>
    CATEGORIES.find(c => c.slug === slug)