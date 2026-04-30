import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Walkie Talkies & Communication', slug: 'walkie-talkies', description: 'Long-range communication devices for various needs.', icon: 'Radio' },
  { id: '2', name: 'Security & Surveillance Cameras', slug: 'security-cameras', description: 'Advanced security solutions for home and business.', icon: 'ShieldCheck' },
  { id: '3', name: 'Ring Lights & LED Lights', slug: 'ring-lights', description: 'Professional lighting for content creators.', icon: 'Lightbulb' },
  { id: '4', name: 'Photography & Camera Accessories', slug: 'photography', description: 'Essential tools for every photographer.', icon: 'Camera' },
  { id: '5', name: 'Tripod Stands', slug: 'tripods', description: 'Stable support for your cameras and smartphones.', icon: 'Disc' },
  { id: '6', name: 'Airpods, Headphones & Earphones', slug: 'audio', description: 'High-quality sound for an immersive experience.', icon: 'Headphones' },
  { id: '7', name: 'Smart Watches', slug: 'smart-watches', description: 'Stay connected and track your health on the go.', icon: 'Watch' },
  { id: '8', name: 'Microphones', slug: 'microphones', description: 'Crystal clear audio for recording and streaming.', icon: 'Mic' },
  { id: '9', name: 'Wall Clocks & Stopwatches', slug: 'clocks', description: 'Precise timekeeping for any environment.', icon: 'Clock' },
  { id: '10', name: 'Sunglasses & Bluetooth Devices', slug: 'sunglasses', description: 'Stylish eyewear with smart features.', icon: 'Bluetooth' },
  { id: '11', name: 'Home Decor', slug: 'home-decor', description: 'Tech-infused decor to elevate your living space.', icon: 'Home' },
  { id: '12', name: 'Car Accessories', slug: 'car-accessories', description: 'Smart gadgets for a better driving experience.', icon: 'Car' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'BaoFeng UV-5R Walkie Talkie',
    price: 4500,
    category: 'walkie-talkies',
    image: 'https://picsum.photos/seed/walkie-talkie/600/600',
    description: 'Professional dual-band portable radio with clear sound and long range.',
    features: ['128 Channels', 'Dual Band', 'FM Radio', 'LED Flashlight'],
    isHotDeals: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'p2',
    name: 'Smart 360° WiFi IP Camera',
    price: 3800,
    category: 'security-cameras',
    image: 'https://picsum.photos/seed/ipcamera/600/600',
    description: 'Monitor your space from anywhere with night vision and two-way audio.',
    features: ['1080p Full HD', 'Two-Way Audio', 'Motion Detection', 'Cloud Storage'],
    isHotDeals: true,
    stockStatus: 'Limited Stock'
  },
  {
    id: 'p3',
    name: '18-Inch Professional Ring Light',
    price: 6500,
    category: 'ring-lights',
    image: 'https://picsum.photos/seed/ringlight/600/600',
    description: 'Large ring light with adjustable brightness and color temperature for perfect shots.',
    features: ['3 Color Modes', 'Dimmable Brightness', 'Phone Holder Included', 'USB Powered'],
    isHotDeals: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'p4',
    name: 'Premium Smart Watch Series X',
    price: 5200,
    category: 'smart-watches',
    image: 'https://picsum.photos/seed/smartwatch/600/600',
    description: 'Feature-packed smartwatch with heart rate monitoring, sleep tracking, and notifications.',
    features: ['Water Resistant', 'Heart Rate Monitor', '7-Day Battery Life', 'Touch Screen'],
    isHotDeals: false,
    stockStatus: 'In Stock'
  },
  {
    id: 'p5',
    name: 'Godox SL60W Video Light',
    price: 18500,
    category: 'ring-lights',
    image: 'https://picsum.photos/seed/videolight/600/600',
    description: 'Powerful continuous light source for high-quality video production.',
    features: ['60W COB LED', 'Remote Control', 'Bowens Mount', 'Stable Temperature'],
    isHotDeals: false,
    stockStatus: 'In Stock'
  },
  {
    id: 'p6',
    name: 'Fifine K669B USB Microphone',
    price: 4800,
    category: 'microphones',
    image: 'https://picsum.photos/seed/mic/600/600',
    description: 'Metal body USB microphone for recording, streaming and zoom calls.',
    features: ['Plug & Play', 'Cardioid Pattern', 'Volume Control', 'Rich Audio'],
    isHotDeals: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'p7',
    name: 'Portable Bluetooth Car Scanner',
    price: 2500,
    category: 'car-accessories',
    image: 'https://picsum.photos/seed/carscanner/600/600',
    description: 'Diagnose your car engine health directly from your smartphone.',
    features: ['OBD2 Bluetooth', 'Real-time Data', 'Easy Setup', 'Android/iOS'],
    isHotDeals: false,
    stockStatus: 'In Stock'
  }
];

